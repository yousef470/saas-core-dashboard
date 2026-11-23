import { addOrder, getOrders } from "../orderService";
import { upsertCustomer } from "../crmService";

import {
  notifyPaymentCompleted,
  notifyNewOrder,
  notifyCustomerPaymentCompleted,
  notifyCustomerNewOrder,
} from "../notificationService";

const USERS_STORAGE_KEY = "saas_users";

const readUsers = () => {
  try {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to read users:", error);

    return [];
  }
};

const normalizeEmail = (email) =>
  String(email || "")
    .trim()
    .toLowerCase();

/**
 * Find the real application account connected
 * to the checkout customer.
 */
const getCheckoutUser = (customer) => {
  const users = readUsers();

  const accountUserId = String(
    customer?.accountUserId || "",
  ).trim();

  const email = normalizeEmail(customer?.email);

  if (accountUserId) {
    const byId = users.find(
      (user) => String(user?.id || "") === accountUserId,
    );

    if (byId) {
      return byId;
    }
  }

  if (email) {
    return (
      users.find(
        (user) =>
          normalizeEmail(user?.email) === email,
      ) || null
    );
  }

  return null;
};

/**
 * Get the customer's most recent completed order.
 *
 * "Twice in a row" means:
 * the latest completed purchase is already
 * for the exact same plan.
 */
const getLatestCompletedOrderForCustomer = (customer) => {
  const orders = getOrders();

  const accountUserId = String(
    customer?.accountUserId || "",
  ).trim();

  const email = normalizeEmail(customer?.email);

  const matchingOrders = orders
    .filter((order) => {
      const status = String(
        order?.status || "",
      ).toLowerCase();

      if (status !== "completed") {
        return false;
      }

      const orderAccountUserId = String(
        order?.customer?.accountUserId ||
          order?.accountUserId ||
          "",
      ).trim();

      const orderEmail = normalizeEmail(
        order?.customer?.email ||
          order?.customerEmail ||
          order?.email,
      );

      if (
        accountUserId &&
        orderAccountUserId
      ) {
        return orderAccountUserId === accountUserId;
      }

      if (email && orderEmail) {
        return orderEmail === email;
      }

      return false;
    })
    .sort((a, b) => {
      const dateA = new Date(
        a?.paidAt ||
          a?.createdAt ||
          a?.date ||
          0,
      ).getTime();

      const dateB = new Date(
        b?.paidAt ||
          b?.createdAt ||
          b?.date ||
          0,
      ).getTime();

      return dateB - dateA;
    });

  return matchingOrders[0] || null;
};

export async function processPayment({
  plan,
  customer,
  paymentMethod,
  total,
  subtotal,
  discount,
}) {
  /*
   * ---------------------------------------------------------
   * CHECKOUT ACCESS
   * ---------------------------------------------------------
   */

  const checkoutUser = getCheckoutUser(customer);

  if (checkoutUser) {
    const role = String(
      checkoutUser?.role || "",
    ).toLowerCase();

    const accountType = String(
      checkoutUser?.accountType || "",
    ).toLowerCase();

    /*
     * Employees cannot make purchases.
     *
     * Owner/Admin are explicit exceptions.
     */
    const isEmployee = accountType === "employee";

    const isPrivileged =
      role === "owner" ||
      role === "admin";

    if (isEmployee && !isPrivileged) {
      return {
        success: false,
        code: "CHECKOUT_NOT_ALLOWED",
        message:
          "Employee accounts cannot make purchases.",
      };
    }
  }

  /*
   * ---------------------------------------------------------
   * DUPLICATE PLAN PROTECTION
   * ---------------------------------------------------------
   */

  const latestOrder =
    getLatestCompletedOrderForCustomer(customer);

  const selectedPlanId = String(
    plan?.id || "",
  ).trim();

  const latestPlanId = String(
    latestOrder?.planId || "",
  ).trim();

  if (
    selectedPlanId &&
    latestPlanId &&
    selectedPlanId === latestPlanId
  ) {
    return {
      success: false,
      code: "DUPLICATE_PLAN",
      message:
        "The customer already purchased this plan.",
    };
  }

  /*
   * ---------------------------------------------------------
   * DEMO PAYMENT PROCESSING
   * ---------------------------------------------------------
   */

  await new Promise((resolve) =>
    setTimeout(resolve, 2000),
  );

  const now = new Date().toISOString();

  const timestamp = Date.now();

  const orderId = `ORD-${timestamp}`;

  const invoiceId = `INV-${timestamp}`;

  const transactionId = `TXN-${Math.random()
    .toString(36)
    .substring(2, 10)
    .toUpperCase()}`;

  const planName =
    typeof plan?.name === "object"
      ? plan.name.en ||
        plan.name.ar ||
        ""
      : plan?.name || "";

  /*
   * ---------------------------------------------------------
   * CREATE ORDER
   * ---------------------------------------------------------
   */

  const order = {
    id: orderId,

    orderId,

    invoiceId,

    transactionId,

    customer: {
      ...customer,
    },

    customerName:
      customer?.fullName ||
      customer?.name ||
      "",

    customerEmail: customer?.email || "",

    plan: planName,

    planId: plan?.id || "",

    subtotal: Number(subtotal) || 0,

    discount: Number(discount) || 0,

    total: Number(total) || 0,

    paymentMethod: paymentMethod || "card",

    subscriptionStatus: "paid",

    status: "Completed",

    createdAt: now,

    paidAt: now,

    date: now.split("T")[0],
  };

  addOrder(order);

  /*
   * ---------------------------------------------------------
   * UPDATE ACCOUNT TYPE
   * ---------------------------------------------------------
   *
   * Only normal accounts become customers.
   * Owner/Admin remain Owner/Admin.
   */

  const savedUsers = localStorage.getItem(
    USERS_STORAGE_KEY,
  );

  if (savedUsers) {
    try {
      const users = JSON.parse(savedUsers);

      const updatedUsers = users.map((user) => {
        const sameAccount =
          customer?.accountUserId &&
          String(user?.id) ===
            String(customer.accountUserId);

        const sameEmail =
          normalizeEmail(user?.email) ===
          normalizeEmail(customer?.email);

        if (!sameAccount && !sameEmail) {
          return user;
        }

        /*
         * Only normal accounts become
         * customers after purchase.
         */
        if (user.accountType !== "normal") {
          return user;
        }

        return {
          ...user,

          accountType: "customer",

          activityLog: [
            {
              id: crypto.randomUUID(),

              action: "Subscription Purchased",

              description:
                `Customer subscribed to ${planName}`,

              createdAt: now,
            },

            ...(user.activityLog || []),
          ],
        };
      });

      localStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify(updatedUsers),
      );

      /*
       * Refresh the current account/session context
       * after the account type changes.
       */
      window.dispatchEvent(
        new CustomEvent("notificationsUpdated"),
      );
    } catch (error) {
      console.error(
        "Failed to update customer account type:",
        error,
      );
    }
  }

  /*
   * ---------------------------------------------------------
   * CREATE / UPDATE CRM CUSTOMER
   * ---------------------------------------------------------
   */

  const crmCustomer = upsertCustomer({
    ...customer,

    accountUserId:
      customer?.accountUserId ||
      checkoutUser?.id ||
      "",

    fullName:
      customer?.fullName ||
      customer?.name ||
      "",

    name:
      customer?.fullName ||
      customer?.name ||
      "",

    plan: planName,

    planId: plan?.id || "",

    revenue: Number(total) || 0,

    status: "active",

    subscriptionStatus: "paid",

    invoiceId,

    orderId,

    transactionId,

    paymentMethod: paymentMethod || "card",

    createdAt: now,
  });

  /*
   * ---------------------------------------------------------
   * ADMIN NOTIFICATIONS
   * ---------------------------------------------------------
   *
   * Keep the existing Admin Dashboard notifications.
   */

  notifyPaymentCompleted({
    customerName:
      customer?.fullName ||
      customer?.name ||
      "",

    planName,

    amount: Number(total) || 0,
  });

  notifyNewOrder({
    customerName:
      customer?.fullName ||
      customer?.name ||
      "",

    planName,

    amount: Number(total) || 0,

    orderId,
  });

  /*
   * ---------------------------------------------------------
   * CUSTOMER PORTAL NOTIFICATIONS
   * ---------------------------------------------------------
   *
   * Notify the linked account after the successful
   * payment and order creation.
   */

  const notificationUserId =
    customer?.accountUserId ||
    checkoutUser?.id ||
    null;

  const notificationEmail =
    customer?.email ||
    checkoutUser?.email ||
    "";

  notifyCustomerPaymentCompleted({
    userId: notificationUserId,

    email: notificationEmail,

    planName,

    amount: Number(total) || 0,

    orderId,
  });

  notifyCustomerNewOrder({
    userId: notificationUserId,

    email: notificationEmail,

    planName,

    amount: Number(total) || 0,

    orderId,
  });

  return {
    success: true,

    ...order,

    crmCustomer,
  };
}

