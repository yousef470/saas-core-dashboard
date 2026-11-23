const USERS_STORAGE_KEY = "saas_users";

/**
 * Default notification preferences for customer accounts.
 */
const DEFAULT_NOTIFICATION_PREFERENCES = {
  order: true,
  payment: true,
  subscription: true,
  support: true,
  account: true,
};

/**
 * Read users from LocalStorage.
 */
const getUsers = () => {
  const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

  if (!savedUsers) return [];

  try {
    const parsed = JSON.parse(savedUsers);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error parsing saas_users:", error);
    return [];
  }
};

/**
 * Save users to LocalStorage.
 */
const saveUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

/**
 * Notify the application that user notifications have changed.
 */
const dispatchNotificationsUpdated = () => {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent("notificationsUpdated"));
};

/**
 * Normalize an email address for matching.
 */
const normalizeEmail = (email) => {
  return String(email || "")
    .trim()
    .toLowerCase();
};

/**
 * Check whether a user is an owner or administrator.
 */
const isAdminUser = (user) => {
  const role = String(user?.role || "").toLowerCase();

  return user?.accountType === "owner" || role === "owner" || role === "admin";
};

/**
 * Check whether a user can receive customer portal notifications.
 *
 * Employee accounts and administrator accounts are excluded.
 */
const isCustomerNotificationRecipient = (user) => {
  if (!user || isAdminUser(user)) {
    return false;
  }

  if (user.accountType === "employee") {
    return false;
  }

  return true;
};

/**
 * Check whether a customer allows a specific notification type.
 *
 * Existing accounts without saved preferences use defaults.
 * Unknown notification types remain enabled for backward compatibility.
 */
const canReceiveCustomerNotification = (user, type) => {
  if (!isCustomerNotificationRecipient(user)) {
    return false;
  }

  const savedPreferences =
    user.notificationPreferences &&
    typeof user.notificationPreferences === "object" &&
    !Array.isArray(user.notificationPreferences)
      ? user.notificationPreferences
      : {};

  const preferences = {
    ...DEFAULT_NOTIFICATION_PREFERENCES,
    ...savedPreferences,
  };

  if (
    !Object.prototype.hasOwnProperty.call(
      DEFAULT_NOTIFICATION_PREFERENCES,
      type,
    )
  ) {
    return true;
  }

  return preferences[type] !== false;
};

/**
 * Find a customer account using its user ID or email.
 */
const findCustomerRecipient = ({ userId, email } = {}) => {
  const users = getUsers();
  const normalizedEmail = normalizeEmail(email);

  const customer = users.find((user) => {
    if (!isCustomerNotificationRecipient(user)) {
      return false;
    }

    const matchesUserId = userId != null && String(user.id) === String(userId);

    const matchesEmail =
      normalizedEmail !== "" && normalizeEmail(user.email) === normalizedEmail;

    return matchesUserId || matchesEmail;
  });

  return {
    users,
    customer: customer || null,
  };
};

/**
 * Add a notification to a specific customer account.
 *
 * The customer can be identified using:
 * - userId
 * - email
 *
 * Existing notifications are preserved.
 * Customer notification preferences are respected.
 */
export const notifyCustomer = ({
  userId,
  email,
  title,
  message,
  type = "account",
  relatedId = null,
  metadata = {},
}) => {
  console.log("[Customer Notification] Started:", {
    userId,
    email,
    type,
  });

  const users = getUsers();
  const normalizedEmail = normalizeEmail(email);

  console.log("[Customer Notification] Users loaded:", users.length);

  const matchedUser = users.find((user) => {
    if (!isCustomerNotificationRecipient(user)) {
      return false;
    }

    const matchesUserId = userId != null && String(user.id) === String(userId);

    const matchesEmail =
      normalizedEmail !== "" && normalizeEmail(user.email) === normalizedEmail;

    return matchesUserId || matchesEmail;
  });

  if (!matchedUser) {
    console.error("[Customer Notification] Recipient not found:", {
      userId: userId ?? null,
      email: normalizedEmail || null,
      type,
      eligibleUsers: users
        .filter(isCustomerNotificationRecipient)
        .map((user) => ({
          id: user.id,
          accountType: user.accountType,
          email: user.email,
        })),
    });

    return false;
  }

  console.log("[Customer Notification] Recipient found:", {
    id: matchedUser.id,
    accountType: matchedUser.accountType,
    email: matchedUser.email,
  });

  // Stop creating this notification if the customer disabled its category.
  if (!canReceiveCustomerNotification(matchedUser, type)) {
    console.log("[Customer Notification] Disabled by customer preferences:", {
      userId: matchedUser.id,
      type,
    });

    return false;
  }

  const isArabic = matchedUser.language === "ar";

  const notification = {
    id: crypto.randomUUID(),
    audience: "customer",
    type,
    title: String(title || (isArabic ? "إشعار جديد" : "New Notification")),
    message: String(message || ""),
    read: false,
    createdAt: new Date().toISOString(),

    ...(relatedId != null ? { relatedId: String(relatedId) } : {}),

    ...(metadata && typeof metadata === "object" ? { metadata } : {}),
  };

  const updatedUsers = users.map((user) => {
    if (String(user.id) !== String(matchedUser.id)) {
      return user;
    }

    return {
      ...user,
      notifications: [
        notification,
        ...(Array.isArray(user.notifications) ? user.notifications : []),
      ],
    };
  });

  try {
    saveUsers(updatedUsers);

    const savedUsers = getUsers();

    const savedCustomer = savedUsers.find(
      (user) => String(user.id) === String(matchedUser.id),
    );

    const savedNotification = savedCustomer?.notifications?.find(
      (item) => item.id === notification.id,
    );

    console.log("[Customer Notification] Save result:", {
      userId: matchedUser.id,
      type,
      saved: Boolean(savedNotification),
      notificationsCount: savedCustomer?.notifications?.length ?? 0,
    });

    if (!savedNotification) {
      console.error("[Customer Notification] Notification missing after save.");

      return false;
    }

    dispatchNotificationsUpdated();

    return notification;
  } catch (error) {
    console.error("[Customer Notification] Failed to save:", error);

    return false;
  }
};

/**
 * Notify a customer after successful payment.
 */
export const notifyCustomerPaymentCompleted = ({
  userId,
  email,
  planName,
  amount,
  orderId,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  const formattedAmount = Number(amount || 0).toLocaleString(
    isArabic ? "ar-EG" : "en-US",
  );

  return notifyCustomer({
    userId: customer.id,
    type: "payment",
    title: isArabic ? "تم الدفع بنجاح" : "Payment Successful",
    message: isArabic
      ? `تم استلام دفعتك بنجاح بقيمة ${formattedAmount} مقابل خطة ${
          planName || "الاشتراك"
        }.`
      : `Your payment of ${formattedAmount} was successful for the ${
          planName || "selected subscription"
        } plan.`,
    relatedId: orderId,
    metadata: {
      amount: Number(amount) || 0,
      planName: planName || "",
      orderId: orderId || null,
    },
  });
};

/**
 * Notify a customer when an order is created.
 */
export const notifyCustomerNewOrder = ({
  userId,
  email,
  planName,
  amount,
  orderId,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  const formattedAmount = Number(amount || 0).toLocaleString(
    isArabic ? "ar-EG" : "en-US",
  );

  return notifyCustomer({
    userId: customer.id,
    type: "order",
    title: isArabic ? "تم إنشاء طلبك" : "Order Created",
    message: isArabic
      ? `تم إنشاء طلبك بنجاح${
          planName ? ` لخطة ${planName}` : ""
        }. قيمة الطلب: ${formattedAmount}. رقم الطلب: ${orderId || "غير متاح"}.`
      : `Your order has been created successfully${
          planName ? ` for the ${planName} plan` : ""
        }. Order amount: ${formattedAmount}. Order ID: ${orderId || "N/A"}. `,
    relatedId: orderId,
    metadata: {
      amount: Number(amount) || 0,
      planName: planName || "",
      orderId: orderId || null,
    },
  });
};

/**
 * Notify a customer when their order status changes.
 */
export const notifyCustomerOrderStatusChanged = ({
  userId,
  email,
  orderId,
  orderStatus,
  previousStatus,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  const statusLabels = {
    Completed: {
      en: "Completed",
      ar: "مكتمل",
    },
    Pending: {
      en: "Pending",
      ar: "قيد الانتظار",
    },
    Cancelled: {
      en: "Cancelled",
      ar: "ملغي",
    },
    Processing: {
      en: "Processing",
      ar: "قيد المعالجة",
    },
    Refunded: {
      en: "Refunded",
      ar: "تم رد المبلغ",
    },
  };

  const currentStatus = String(orderStatus || "");
  const oldStatus = String(previousStatus || "");

  const currentStatusLabel =
    statusLabels[currentStatus]?.[isArabic ? "ar" : "en"] || currentStatus;

  const previousStatusLabel =
    statusLabels[oldStatus]?.[isArabic ? "ar" : "en"] || oldStatus;

  return notifyCustomer({
    userId: customer.id,
    type: "order",
    title: isArabic ? "تم تحديث حالة الطلب" : "Order Status Updated",
    message: isArabic
      ? `تم تحديث حالة الطلب ${orderId || ""} إلى: ${currentStatusLabel}.`
      : `The status of order ${
          orderId || ""
        } has been updated to: ${currentStatusLabel}.`,
    relatedId: orderId,
    metadata: {
      orderId: orderId || null,
      previousStatus: oldStatus,
      orderStatus: currentStatus,
      previousStatusLabel,
      currentStatusLabel,
    },
  });
};

/**
 * Notify a customer when their subscription or plan changes.
 */
export const notifyCustomerSubscriptionChanged = ({
  userId,
  email,
  previousPlan,
  newPlan,
  subscriptionStatus,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  const statusLabels = {
    active: {
      en: "Active",
      ar: "نشط",
    },
    paid: {
      en: "Paid",
      ar: "مدفوع",
    },
    pending: {
      en: "Pending",
      ar: "قيد الانتظار",
    },
    cancelled: {
      en: "Cancelled",
      ar: "ملغي",
    },
    expired: {
      en: "Expired",
      ar: "منتهي",
    },
    suspended: {
      en: "Suspended",
      ar: "معلق",
    },
  };

  const normalizedStatus = String(subscriptionStatus || "").toLowerCase();

  const statusLabel =
    statusLabels[normalizedStatus]?.[isArabic ? "ar" : "en"] ||
    subscriptionStatus ||
    "";

  const hasPlanChanged = String(previousPlan || "") !== String(newPlan || "");

  const hasStatus = Boolean(subscriptionStatus);

  const messageParts = [];

  if (hasPlanChanged) {
    messageParts.push(
      isArabic
        ? `تم تحديث خطتك من ${
            previousPlan || "الخطة السابقة"
          } إلى ${newPlan || "الخطة الجديدة"}.`
        : `Your plan has changed from ${
            previousPlan || "your previous plan"
          } to ${newPlan || "your new plan"}.`,
    );
  }

  if (hasStatus) {
    messageParts.push(
      isArabic
        ? `حالة اشتراكك الحالية: ${statusLabel}.`
        : `Your current subscription status is: ${statusLabel}.`,
    );
  }

  return notifyCustomer({
    userId: customer.id,
    type: "subscription",
    title: isArabic ? "تم تحديث الاشتراك" : "Subscription Updated",
    message:
      messageParts.length > 0
        ? messageParts.join(" ")
        : isArabic
          ? "تم تحديث معلومات اشتراكك."
          : "Your subscription information has been updated.",
    metadata: {
      previousPlan: previousPlan || "",
      newPlan: newPlan || "",
      subscriptionStatus: normalizedStatus || null,
    },
  });
};

/**
 * Notify a customer when a new support message arrives.
 */
export const notifyCustomerSupportMessage = ({
  userId,
  email,
  senderName,
  conversationId,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  return notifyCustomer({
    userId: customer.id,
    type: "support",
    title: isArabic ? "رسالة دعم جديدة" : "New Support Message",
    message: isArabic
      ? `لديك رسالة دعم جديدة${senderName ? ` من ${senderName}` : ""}.`
      : `You have a new support message${
          senderName ? ` from ${senderName}` : ""
        }. `,
    relatedId: conversationId,
    metadata: {
      senderName: senderName || "",
      conversationId: conversationId || null,
    },
  });
};

/**
 * Notify a customer about an important account change.
 */
export const notifyCustomerAccountChanged = ({
  userId,
  email,
  changeType,
  details,
}) => {
  const { customer } = findCustomerRecipient({
    userId,
    email,
  });

  if (!customer) {
    return false;
  }

  const isArabic = customer.language === "ar";

  const accountChangeLabels = {
    password: {
      en: "Your password was changed.",
      ar: "تم تغيير كلمة المرور الخاصة بك.",
    },
    profile: {
      en: "Your account profile was updated.",
      ar: "تم تحديث بيانات ملفك الشخصي.",
    },
    security: {
      en: "Your account security settings were updated.",
      ar: "تم تحديث إعدادات أمان حسابك.",
    },
    email: {
      en: "Your account email was changed.",
      ar: "تم تغيير البريد الإلكتروني لحسابك.",
    },
  };

  const normalizedChangeType = String(changeType || "profile").toLowerCase();

  const defaultMessage = isArabic
    ? "تم إجراء تغيير مهم على حسابك."
    : "An important change was made to your account.";

  const message =
    accountChangeLabels[normalizedChangeType]?.[isArabic ? "ar" : "en"] ||
    details ||
    defaultMessage;

  return notifyCustomer({
    userId: customer.id,
    type: "account",
    title: isArabic ? "تحديث أمان الحساب" : "Account Update",
    message: details || message,
    metadata: {
      changeType: normalizedChangeType,
    },
  });
};

/**
 * Existing Admin Dashboard notifications.
 *
 * The existing recipient rules and notification behavior are preserved.
 * Customer notification preferences do not affect these functions.
 */

export const notifyPaymentCompleted = ({ customerName, planName, amount }) => {
  const users = getUsers();

  console.log("👥 Users inside notifyEmployeeAdded:", users);

  console.log("🔔 notifyPaymentCompleted called");
  console.log("Users:", users);

  const recipients = users.filter((user) => {
    const role = String(user?.role || "").toLowerCase();

    return (
      user?.accountType === "owner" || role === "owner" || role === "admin"
    );
  });

  console.log("Notification recipients:", recipients);

  if (recipients.length === 0) {
    console.warn("⚠️ No notification recipients found");

    return users;
  }

  const updatedUsers = users.map((user) => {
    const role = String(user?.role || "").toLowerCase();

    const shouldNotify =
      user?.accountType === "owner" || role === "owner" || role === "admin";

    if (!shouldNotify) {
      return user;
    }

    const isArabic = user?.language === "ar";

    const notification = {
      id: crypto.randomUUID(),

      title: isArabic ? "اكتملت عملية الدفع" : "Payment Completed",

      message: isArabic
        ? `تم استلام دفعة بقيمة ${amount || 0} للعميل ${
            customerName || "غير معروف"
          } مقابل ${planName || "الخطة"}.`
        : `Payment of ${amount || 0} was completed by ${
            customerName || "Unknown customer"
          } for ${planName || "the selected plan"}. `,

      read: false,

      createdAt: new Date().toISOString(),
    };

    return {
      ...user,

      notifications: [
        notification,
        ...(Array.isArray(user.notifications) ? user.notifications : []),
      ],
    };
  });

  saveUsers(updatedUsers);

  dispatchNotificationsUpdated();

  console.log("✅ Notifications saved:", updatedUsers);

  return updatedUsers;
};

export const notifyNewOrder = ({ customerName, planName, amount, orderId }) => {
  const users = getUsers();

  console.log("👥 Users inside notifyEmployeeAdded:", users);

  const recipients = users.filter((user) => {
    const role = String(user?.role || "").toLowerCase();

    return (
      user?.accountType === "owner" || role === "owner" || role === "admin"
    );
  });

  if (recipients.length === 0) {
    return users;
  }

  const updatedUsers = users.map((user) => {
    const role = String(user?.role || "").toLowerCase();

    const shouldNotify =
      user?.accountType === "owner" || role === "owner" || role === "admin";

    if (!shouldNotify) {
      return user;
    }

    const isArabic = user?.language === "ar";

    const notification = {
      id: crypto.randomUUID(),

      title: isArabic ? "طلب جديد" : "New Order",

      message: isArabic
        ? `تم إنشاء طلب جديد بقيمة ${amount || 0} للعميل ${
            customerName || "غير معروف"
          } مقابل ${planName || "الخطة"}. رقم الطلب: ${orderId || "غير معروف"}.`
        : `A new order of ${amount || 0} was created by ${
            customerName || "Unknown customer"
          } for ${planName || "the selected plan"}. Order ID: ${
            orderId || "Unknown"
          }. `,

      read: false,

      createdAt: new Date().toISOString(),
    };

    return {
      ...user,

      notifications: [
        notification,
        ...(Array.isArray(user.notifications) ? user.notifications : []),
      ],
    };
  });

  saveUsers(updatedUsers);

  dispatchNotificationsUpdated();

  return updatedUsers;
};

export const notifyNewCustomer = ({ customerName, email, planName }) => {
  const users = getUsers();

  console.log("👥 Users inside notifyEmployeeAdded:", users);

  const recipients = users.filter((user) => {
    const role = String(user?.role || "").toLowerCase();

    return (
      user?.accountType === "owner" || role === "owner" || role === "admin"
    );
  });

  if (recipients.length === 0) {
    return users;
  }

  const updatedUsers = users.map((user) => {
    const role = String(user?.role || "").toLowerCase();

    const shouldNotify =
      user?.accountType === "owner" || role === "owner" || role === "admin";

    if (!shouldNotify) {
      return user;
    }

    const isArabic = user?.language === "ar";

    const notification = {
      id: crypto.randomUUID(),

      title: isArabic ? "عميل جديد" : "New Customer",

      message: isArabic
        ? `تمت إضافة عميل جديد: ${
            customerName || "غير معروف"
          }. البريد الإلكتروني: ${email || "غير معروف"}${
            planName ? `، والخطة: ${planName}.` : "."
          }`
        : `A new customer was added: ${
            customerName || "Unknown customer"
          }. Email: ${email || "Unknown"}${
            planName ? `, Plan: ${planName}.` : "."
          }`,

      read: false,

      createdAt: new Date().toISOString(),
    };

    return {
      ...user,

      notifications: [
        notification,
        ...(Array.isArray(user.notifications) ? user.notifications : []),
      ],
    };
  });

  saveUsers(updatedUsers);

  dispatchNotificationsUpdated();

  return updatedUsers;
};

export const notifyEmployeeAdded = ({
  employeeName,
  email,
  jobTitle,
  role,
}) => {
  console.log("🔔 notifyEmployeeAdded called:", {
    employeeName,
    email,
    jobTitle,
    role,
  });

  const users = getUsers();

  console.log("👥 Users inside notifyEmployeeAdded:", users);

  const recipients = users.filter((user) => {
    const userRole = String(user?.role || "").toLowerCase();

    return (
      user?.accountType === "owner" ||
      userRole === "owner" ||
      userRole === "admin"
    );
  });

  if (recipients.length === 0) {
    return users;
  }

  const updatedUsers = users.map((user) => {
    const userRole = String(user?.role || "").toLowerCase();

    const shouldNotify =
      user?.accountType === "owner" ||
      userRole === "owner" ||
      userRole === "admin";

    if (!shouldNotify) {
      return user;
    }

    const isArabic = user?.language === "ar";

    const notification = {
      id: crypto.randomUUID(),

      title: isArabic ? "تمت إضافة موظف" : "Employee Added",

      message: isArabic
        ? `تمت إضافة الموظف ${employeeName || "غير معروف"}${
            jobTitle ? ` كـ ${jobTitle}` : ""
          }${email ? `. البريد الإلكتروني: ${email}` : ""}.`
        : `Employee ${employeeName || "Unknown"}${
            jobTitle ? ` was added as ${jobTitle}` : " was added"
          }${email ? `. Email: ${email}` : ""}${role ? ` Role: ${role}.` : ""}`,

      read: false,

      createdAt: new Date().toISOString(),
    };

    return {
      ...user,

      notifications: [
        notification,
        ...(Array.isArray(user.notifications) ? user.notifications : []),
      ],
    };
  });

  saveUsers(updatedUsers);

  dispatchNotificationsUpdated();

  return updatedUsers;
};
