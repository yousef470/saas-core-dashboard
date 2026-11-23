import { useState } from "react";

import {
  Bell,
  CheckCircle2,
  Info,
  AlertCircle,
  Settings,
  Trash2,
  Circle,
  CreditCard,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";

const DEFAULT_NOTIFICATION_PREFERENCES = {
  payment: true,
  order: true,
  subscription: true,
  support: true,
  account: true,
};

export default function Notifications() {
  const { lang } = useTheme();

  const {
    user,
    isGuest,
    setUser,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    updateNotificationPreferences,
  } = useAuth();

  const isArabic = lang === "ar";
  const isGuestCustomer =
    isGuest && user?.accountType === "customer";

  const [guestNotifications, setGuestNotifications] =
    useState(() => {
      const source = isGuestCustomer
        ? user?.portalData?.notifications
        : [];

      return Array.isArray(source) ? source : [];
    });

  const [guestPreferences, setGuestPreferences] =
    useState(() => ({
      ...DEFAULT_NOTIFICATION_PREFERENCES,
      ...(user?.notificationPreferences || {}),
    }));

  // ---------------------------------------------------------
  // UPDATE GUEST USER WITHOUT LOCALSTORAGE
  // ---------------------------------------------------------
  const updateGuestUser = (updatedNotifications, updatedPreferences) => {
    if (typeof setUser !== "function") return;

    setUser((previousUser) => {
      if (!previousUser) return previousUser;

      return {
        ...previousUser,

        notifications: updatedNotifications,

        portalData: {
          ...previousUser.portalData,
          notifications: updatedNotifications,
        },

        ...(updatedPreferences && {
          notificationPreferences: updatedPreferences,
        }),
      };
    });
  };

  // ---------------------------------------------------------
  // CUSTOMER NOTIFICATIONS ONLY
  // ---------------------------------------------------------
  const notificationSource = isGuestCustomer
    ? guestNotifications
    : user?.notifications;

  const notifications = Array.isArray(notificationSource)
    ? notificationSource
        .filter(
          (notification) =>
            notification?.audience === "customer"
        )
        .sort(
          (a, b) =>
            new Date(b?.createdAt || 0) -
            new Date(a?.createdAt || 0)
        )
    : [];

  const unreadCount = notifications.filter(
    (notification) => !notification?.read
  ).length;

  // ---------------------------------------------------------
  // NOTIFICATION PREFERENCES
  // ---------------------------------------------------------
  const notificationPreferences = isGuestCustomer
    ? guestPreferences
    : {
        ...DEFAULT_NOTIFICATION_PREFERENCES,
        ...(user?.notificationPreferences || {}),
      };

  const handlePreferenceChange = (type, enabled) => {
    if (isGuestCustomer) {
      const updatedPreferences = {
        ...guestPreferences,
        [type]: enabled,
      };

      setGuestPreferences(updatedPreferences);

      updateGuestUser(
        guestNotifications,
        updatedPreferences
      );

      return;
    }

    if (typeof updateNotificationPreferences !== "function") {
      console.error(
        "updateNotificationPreferences is not available in AuthContext."
      );
      return;
    }

    updateNotificationPreferences({
      [type]: enabled,
    });
  };

  // ---------------------------------------------------------
  // FORMAT DATE
  // ---------------------------------------------------------
  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString(
      isArabic ? "ar-EG" : "en-US",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );
  };

  // ---------------------------------------------------------
  // GET NOTIFICATION ICON
  // ---------------------------------------------------------
  const getNotificationIcon = (notification) => {
    const title = String(
      notification?.title || ""
    ).toLowerCase();

    if (
      title.includes("alert") ||
      title.includes("تنبيه") ||
      title.includes("security") ||
      title.includes("أمان")
    ) {
      return {
        icon: <AlertCircle size={20} />,
        iconClass:
          "text-amber-600 dark:text-amber-400",
        iconBg: "bg-amber-500/10",
      };
    }

    if (
      title.includes("subscription") ||
      title.includes("اشتراك") ||
      title.includes("plan") ||
      title.includes("خطة")
    ) {
      return {
        icon: <Info size={20} />,
        iconClass:
          "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-500/10",
      };
    }

    return {
      icon: <CheckCircle2 size={20} />,
      iconClass:
        "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-500/10",
    };
  };

  // ---------------------------------------------------------
  // MARK ALL AS READ
  // ---------------------------------------------------------
  const handleMarkAllAsRead = () => {
    if (unreadCount === 0) return;

    if (isGuestCustomer) {
      const updatedNotifications = guestNotifications.map(
        (notification) =>
          notification?.audience === "customer"
            ? { ...notification, read: true }
            : notification
      );

      setGuestNotifications(updatedNotifications);
      updateGuestUser(updatedNotifications);

      return;
    }

    markAllNotificationsAsRead();
  };

  // ---------------------------------------------------------
  // MARK SINGLE AS READ
  // ---------------------------------------------------------
  const handleNotificationClick = (notification) => {
    if (notification?.read || !notification?.id) return;

    if (isGuestCustomer) {
      const updatedNotifications = guestNotifications.map(
        (item) =>
          item.id === notification.id
            ? { ...item, read: true }
            : item
      );

      setGuestNotifications(updatedNotifications);
      updateGuestUser(updatedNotifications);

      return;
    }

    markNotificationAsRead(notification.id);
  };

  // ---------------------------------------------------------
  // DELETE
  // ---------------------------------------------------------
  const handleDelete = (notificationId) => {
    if (!notificationId) return;

    if (isGuestCustomer) {
      const updatedNotifications = guestNotifications.filter(
        (notification) =>
          notification.id !== notificationId
      );

      setGuestNotifications(updatedNotifications);
      updateGuestUser(updatedNotifications);

      return;
    }

    deleteNotification(notificationId);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {isArabic
            ? "آخر التحديثات والتنبيهات الخاصة بحسابك"
            : "Latest updates and alerts for your account"}
        </p>

        <h1
          className="mt-1 text-2xl sm:text-3xl font-bold"
          style={{ color: "var(--text-main)" }}
        >
          {isArabic ? "الإشعارات" : "Notifications"}
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {isArabic
            ? "تابع آخر الأخبار والتحديثات المتعلقة بحسابك واشتراكاتك."
            : "Stay updated with the latest activity related to your account and subscriptions."}
        </p>
      </div>

      {/* Notification Surface */}
      <div
        className="rounded-3xl overflow-hidden"
        style={{
          background: "var(--bg-card)",
          boxShadow:
            "0 8px 30px rgba(15, 23, 42, 0.04)",
        }}
      >
        {/* Toolbar */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <Bell
                size={21}
                className="text-indigo-600 dark:text-indigo-400"
              />

              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount > 99
                    ? "99+"
                    : unreadCount}
                </span>
              )}
            </div>

            <div>
              <h2
                className="font-bold"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {isArabic
                  ? "كل الإشعارات"
                  : "All Notifications"}
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {notifications.length === 0
                  ? isArabic
                    ? "لا توجد إشعارات جديدة"
                    : "No new notifications"
                  : isArabic
                    ? `${notifications.length} إشعار${
                        notifications.length === 1
                          ? ""
                          : "ات"
                      }`
                    : `${notifications.length} notification${
                        notifications.length === 1
                          ? ""
                          : "s"
                      }`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              unreadCount === 0
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
            }`}
            style={{
              color: "var(--primary-color)",
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
            }}
          >
            <CheckCircle2 size={17} />

            {isArabic
              ? "تحديد الكل كمقروء"
              : "Mark all as read"}
          </button>
        </div>

        {/* Notifications List / Empty State */}
        {notifications.length === 0 ? (
          <div className="px-5 pb-10 sm:px-8 sm:pb-14">
            <div className="max-w-md mx-auto text-center pt-10">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800/70 flex items-center justify-center">
                <Bell
                  size={29}
                  className="text-slate-400 dark:text-slate-500"
                />
              </div>

              <h3
                className="mt-5 text-lg font-bold"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {isArabic
                  ? "أنت على اطلاع بكل شيء"
                  : "You're all caught up"}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {isArabic
                  ? "ستظهر هنا الإشعارات المتعلقة بالطلبات والاشتراكات وحسابك."
                  : "Notifications about your orders, subscriptions, and account activity will appear here."}
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {notifications.map((notification) => {
              const notificationStyle =
                getNotificationIcon(notification);

              return (
                <div
                  key={notification.id}
                  onClick={() =>
                    handleNotificationClick(notification)
                  }
                  className={`group relative p-5 sm:p-6 transition cursor-pointer ${
                    notification.read
                      ? "hover:bg-slate-50/70 dark:hover:bg-slate-900/30"
                      : "bg-indigo-50/40 dark:bg-indigo-950/10 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/20"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${notificationStyle.iconBg} ${notificationStyle.iconClass}`}
                    >
                      {notificationStyle.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="flex items-start gap-2">
                          {!notification.read && (
                            <span
                              className="mt-2 w-2 h-2 rounded-full shrink-0"
                              style={{
                                background:
                                  "var(--primary-color)",
                              }}
                            />
                          )}

                          <h3
                            className={`font-bold ${
                              notification.read
                                ? ""
                                : "font-extrabold"
                            }`}
                            style={{
                              color: "var(--text-main)",
                            }}
                          >
                            {notification.title ||
                              (isArabic
                                ? "إشعار"
                                : "Notification")}
                          </h3>
                        </div>

                        <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                          {formatDate(
                            notification.createdAt
                          )}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {notification.message}
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        {!notification.read && (
                          <span
                            className="inline-flex items-center gap-1.5 text-xs font-semibold"
                            style={{
                              color:
                                "var(--primary-color)",
                            }}
                          >
                            <Circle
                              size={7}
                              fill="currentColor"
                            />

                            {isArabic
                              ? "غير مقروء"
                              : "Unread"}
                          </span>
                        )}

                        {notification.read && (
                          <span className="text-xs text-slate-400 dark:text-slate-500">
                            {isArabic ? "مقروء" : "Read"}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(notification.id);
                      }}
                      className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      title={
                        isArabic
                          ? "حذف الإشعار"
                          : "Delete notification"
                      }
                      aria-label={
                        isArabic
                          ? "حذف الإشعار"
                          : "Delete notification"
                      }
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Notification Types */}
      <div>
        <h2
          className="text-lg font-bold mb-4"
          style={{
            color: "var(--text-main)",
          }}
        >
          {isArabic
            ? "أنواع الإشعارات"
            : "Notification Types"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <NotificationType
            icon={<ShoppingBag size={20} />}
            title={
              isArabic
                ? "تحديثات الطلبات"
                : "Order Updates"
            }
            description={
              isArabic
                ? "تنبيهات عند إنشاء الطلبات أو تحديث حالتها."
                : "Updates when your orders are created or their status changes."
            }
            iconClass="text-emerald-600 dark:text-emerald-400"
            iconBg="bg-emerald-500/10"
          />

          <NotificationType
            icon={<CreditCard size={20} />}
            title={
              isArabic
                ? "المدفوعات"
                : "Payment Updates"
            }
            description={
              isArabic
                ? "إشعارات تأكيد الدفع وتحديثات المعاملات."
                : "Payment confirmations and transaction updates."
            }
            iconClass="text-sky-600 dark:text-sky-400"
            iconBg="bg-sky-500/10"
          />

          <NotificationType
            icon={<Info size={20} />}
            title={
              isArabic
                ? "تحديثات الاشتراك"
                : "Subscription Updates"
            }
            description={
              isArabic
                ? "معلومات مهمة عن خطتك واشتراكك."
                : "Important information about your plan and subscription."
            }
            iconClass="text-indigo-600 dark:text-indigo-400"
            iconBg="bg-indigo-500/10"
          />

          <NotificationType
            icon={<MessageCircle size={20} />}
            title={
              isArabic
                ? "رسائل الدعم"
                : "Support Messages"
            }
            description={
              isArabic
                ? "تنبيهات عند وصول رسائل جديدة من فريق الدعم."
                : "Notifications when new support messages arrive."
            }
            iconClass="text-blue-600 dark:text-blue-400"
            iconBg="bg-blue-500/10"
          />

          <NotificationType
            icon={<ShieldCheck size={20} />}
            title={
              isArabic
                ? "تنبيهات الحساب"
                : "Account Alerts"
            }
            description={
              isArabic
                ? "تنبيهات الأمان والتغييرات المهمة على حسابك."
                : "Security alerts and important account changes."
            }
            iconClass="text-amber-600 dark:text-amber-400"
            iconBg="bg-amber-500/10"
          />
        </div>
      </div>

      {/* Notification Preferences */}
      <div
        className="rounded-3xl p-5 sm:p-6"
        style={{
          background: "var(--bg-card)",
          boxShadow:
            "0 8px 30px rgba(15, 23, 42, 0.04)",
        }}
      >
        <div className="flex items-start gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/70 flex items-center justify-center shrink-0">
            <Settings
              size={19}
              className="text-slate-500 dark:text-slate-400"
            />
          </div>

          <div>
            <h2
              className="font-bold"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic
                ? "تفضيلات الإشعارات"
                : "Notification Preferences"}
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {isArabic
                ? "تحكم في أنواع الإشعارات التي تريد استلامها داخل بوابة العميل."
                : "Choose which types of notifications you want to receive in your customer portal."}
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          <NotificationPreference
            icon={<CreditCard size={19} />}
            title={
              isArabic
                ? "إشعارات المدفوعات"
                : "Payment Notifications"
            }
            description={
              isArabic
                ? "تأكيد عمليات الدفع وتحديثات المعاملات."
                : "Payment confirmations and transaction updates."
            }
            enabled={notificationPreferences.payment}
            onChange={(enabled) =>
              handlePreferenceChange("payment", enabled)
            }
            isArabic={isArabic}
          />

          <NotificationPreference
            icon={<ShoppingBag size={19} />}
            title={
              isArabic
                ? "إشعارات الطلبات"
                : "Order Notifications"
            }
            description={
              isArabic
                ? "إنشاء الطلبات وتغييرات حالة الطلب."
                : "New orders and order status changes."
            }
            enabled={notificationPreferences.order}
            onChange={(enabled) =>
              handlePreferenceChange("order", enabled)
            }
            isArabic={isArabic}
          />

          <NotificationPreference
            icon={<Info size={19} />}
            title={
              isArabic
                ? "إشعارات الاشتراك"
                : "Subscription Notifications"
            }
            description={
              isArabic
                ? "تحديثات الخطط والاشتراكات."
                : "Plan and subscription updates."
            }
            enabled={notificationPreferences.subscription}
            onChange={(enabled) =>
              handlePreferenceChange("subscription", enabled)
            }
            isArabic={isArabic}
          />

          <NotificationPreference
            icon={<MessageCircle size={19} />}
            title={
              isArabic
                ? "إشعارات الدعم"
                : "Support Notifications"
            }
            description={
              isArabic
                ? "الرسائل الجديدة من فريق الدعم."
                : "New messages from the support team."
            }
            enabled={notificationPreferences.support}
            onChange={(enabled) =>
              handlePreferenceChange("support", enabled)
            }
            isArabic={isArabic}
          />

          <NotificationPreference
            icon={<ShieldCheck size={19} />}
            title={
              isArabic
                ? "تنبيهات الحساب"
                : "Account Alerts"
            }
            description={
              isArabic
                ? "تغييرات كلمة المرور والتنبيهات الأمنية."
                : "Password changes and security alerts."
            }
            enabled={notificationPreferences.account}
            onChange={(enabled) =>
              handlePreferenceChange("account", enabled)
            }
            isArabic={isArabic}
          />
        </div>

        <p className="mt-5 text-xs leading-5 text-slate-400 dark:text-slate-500">
          {isArabic
            ? "هذه التفضيلات تتحكم في إنشاء الإشعارات الجديدة. الإشعارات الموجودة بالفعل لن تُحذف عند تغيير الإعدادات."
            : "These preferences control newly generated notifications. Existing notifications will not be deleted when you change the settings."}
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// NOTIFICATION TYPE CARD
// ---------------------------------------------------------
function NotificationType({
  icon,
  title,
  description,
  iconClass,
  iconBg,
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: "var(--bg-card)",
        boxShadow:
          "0 6px 24px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg} ${iconClass}`}
      >
        {icon}
      </div>

      <h3
        className="mt-4 font-bold"
        style={{
          color: "var(--text-main)",
        }}
      >
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

// ---------------------------------------------------------
// NOTIFICATION PREFERENCE SWITCH
// ---------------------------------------------------------
function NotificationPreference({
  icon,
  title,
  description,
  enabled,
  onChange,
  isArabic,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/70 flex items-center justify-center shrink-0 text-slate-500 dark:text-slate-400">
          {icon}
        </div>

        <div className="min-w-0">
          <h3
            className="text-sm font-semibold"
            style={{
              color: "var(--text-main)",
            }}
          >
            {title}
          </h3>

          <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
            {description}
          </p>

          <span
            className={`inline-block mt-2 text-xs font-medium ${
              enabled
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-slate-400 dark:text-slate-500"
            }`}
          >
            {enabled
              ? isArabic
                ? "مفعّل"
                : "Enabled"
              : isArabic
                ? "متوقف"
                : "Disabled"}
          </span>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={Boolean(enabled)}
        aria-label={title}
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
          enabled
            ? "bg-indigo-600 focus-visible:ring-indigo-500"
            : "bg-slate-300 dark:bg-slate-700 focus-visible:ring-slate-400"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            enabled
              ? isArabic
                ? "-translate-x-1"
                : "translate-x-6"
              : isArabic
                ? "-translate-x-6"
                : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}