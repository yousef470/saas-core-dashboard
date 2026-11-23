import { Link } from "react-router-dom";

import {
  CreditCard,
  CalendarDays,
  ShoppingBag,
  Receipt,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getPricing } from "../../services/pricingService";
import { getCustomers } from "../../services/crmService";

/* =========================================================
   SHARED STYLES
========================================================= */

const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

const primaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-600";

const secondaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700 transition-all hover:bg-indigo-100 active:scale-[0.98] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20";

/* =========================================================
   SUBSCRIPTION PAGE
========================================================= */

export default function Subscription() {
  const { user, isGuest } = useAuth();

  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const guestPortalData = isGuest ? user?.portalData || {} : {};

  const guestSubscription = guestPortalData.subscription || null;

  const customerEmail = user?.email?.trim().toLowerCase();

  /* ---------------------------------------------------------
     ORDERS
  --------------------------------------------------------- */

  const allOrders = isGuest ? [] : getOrders();

  const orders = isGuest
    ? guestPortalData.orders || []
    : customerEmail
      ? allOrders.filter(
          (order) =>
            order?.customerEmail?.trim().toLowerCase() === customerEmail,
        )
      : [];

  /* ---------------------------------------------------------
     PLANS AND CRM
  --------------------------------------------------------- */

  const plans = getPricing();

  const crmCustomers = isGuest ? [] : getCustomers();

  const crmCustomer = isGuest
    ? guestPortalData.customer || null
    : user?.id
      ? crmCustomers.find(
          (customer) =>
            String(customer?.accountUserId || "") === String(user.id),
        )
      : null;

  /* ---------------------------------------------------------
     CURRENT SUBSCRIPTION
  --------------------------------------------------------- */

  const currentOrder = [...orders]
    .filter(
      (order) =>
        order?.status === "Completed" &&
        order?.subscriptionStatus === "paid",
    )
    .sort(
      (a, b) =>
        new Date(b?.createdAt || b?.date || 0) -
        new Date(a?.createdAt || a?.date || 0),
    )[0];

  const currentPlan = currentOrder
    ? plans.find((plan) => plan.id === currentOrder.planId)
    : null;

  const crmPlan = crmCustomer?.planId
    ? plans.find((plan) => plan.id === crmCustomer.planId)
    : null;

  const hasRealSubscription = Boolean(currentOrder);

  const planName = isGuest
    ? guestSubscription?.planName ||
      crmCustomer?.plan ||
      currentOrder?.plan ||
      "-"
    : currentPlan?.name?.[lang] ||
      currentPlan?.name?.en ||
      currentOrder?.plan ||
      crmPlan?.name?.[lang] ||
      crmPlan?.name?.en ||
      crmCustomer?.plan ||
      "-";

  const planPrice = isGuest
    ? guestSubscription?.price ??
      currentOrder?.total ??
      0
    : currentPlan?.price ??
      currentOrder?.total ??
      crmCustomer?.revenue ??
      crmPlan?.price ??
      0;

  const orderId = currentOrder?.orderId || currentOrder?.id || "-";

  const purchaseDate =
    currentOrder?.createdAt ||
    currentOrder?.date ||
    crmCustomer?.createdAt ||
    null;

  const paymentMethod =
    currentOrder?.paymentMethod || crmCustomer?.paymentMethod || null;

  const hasSubscription = isGuest
    ? Boolean(guestSubscription || currentOrder)
    : Boolean(currentOrder || crmCustomer);

  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  /* ---------------------------------------------------------
     DATE FORMATTER
  --------------------------------------------------------- */

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  /* ---------------------------------------------------------
     RENDER
  --------------------------------------------------------- */

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="space-y-8">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            {isArabic ? "إدارة الحساب" : "Account Management"}
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {isArabic ? "الاشتراك" : "My Subscription"}
          </h1>

          <p className={`mt-2 max-w-2xl text-sm leading-6 ${mutedTextClasses}`}>
            {isArabic
              ? "عرض خطتك الحالية وتفاصيل الاشتراك والمدفوعات."
              : "View your current plan, subscription details, and payments."}
          </p>
        </div>

        {/* =====================================================
            EMPTY SUBSCRIPTION
        ====================================================== */}

        {!hasSubscription ? (
          <EmptySubscription isArabic={isArabic} />
        ) : (
          <>
            {/* =====================================================
                CURRENT PLAN
            ====================================================== */}

            <section
              className={`${cardClasses} relative overflow-hidden rounded-3xl`}
            >
              {/* TOP ACCENT */}

              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600" />

              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                  {/* PLAN INFO */}

                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                      <CreditCard size={25} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={`text-xs font-semibold uppercase tracking-wider ${mutedTextClasses}`}
                        >
                          {isArabic ? "الخطة الحالية" : "Current Plan"}
                        </p>

                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                          <CheckCircle2 size={12} />

                          {isArabic ? "نشط" : "Active"}
                        </span>
                      </div>

                      <h2 className="mt-1 truncate text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {planName}
                      </h2>
                    </div>
                  </div>

                  {/* PRICE */}

                  <div
                    className={
                      isArabic
                        ? "text-right lg:text-left"
                        : "text-left lg:text-right"
                    }
                  >
                    <p className={`text-xs ${mutedTextClasses}`}>
                      {isArabic ? "السعر المدفوع" : "Paid Amount"}
                    </p>

                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        ${Number(planPrice || 0).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* SUBSCRIPTION STATUS */}

                <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/10 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-emerald-600 dark:text-emerald-400"
                    />

                    <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      {isArabic
                        ? "اشتراكك نشط"
                        : "Your subscription is active"}
                    </span>
                  </div>

                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {hasRealSubscription
                      ? isArabic
                        ? "تم الدفع بنجاح"
                        : "Payment completed"
                      : isArabic
                        ? "اشتراك مُدار من الإدارة"
                        : "Admin-managed subscription"}
                  </span>
                </div>
              </div>
            </section>

            {/* =====================================================
                SUBSCRIPTION DETAILS
            ====================================================== */}

            <section>
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {isArabic ? "تفاصيل الاشتراك" : "Subscription Details"}
                </h2>

                <p className={`mt-1 text-sm ${mutedTextClasses}`}>
                  {isArabic
                    ? "معلومات عملية الشراء والدفعة الحالية."
                    : "Information about your purchase and current payment."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <DetailCard
                  icon={<CalendarDays size={19} />}
                  label={isArabic ? "تاريخ الشراء" : "Purchase Date"}
                  value={formatDate(purchaseDate)}
                />

                <DetailCard
                  icon={<ShoppingBag size={19} />}
                  label={isArabic ? "رقم الطلب" : "Order ID"}
                  value={orderId}
                />

                <DetailCard
                  icon={<Receipt size={19} />}
                  label={isArabic ? "طريقة الدفع" : "Payment Method"}
                  value={
                    paymentMethod
                      ? String(paymentMethod).charAt(0).toUpperCase() +
                        String(paymentMethod).slice(1)
                      : "-"
                  }
                />
              </div>
            </section>

            {/* =====================================================
                SUBSCRIPTION ACTIONS
            ====================================================== */}

            <section className={`${cardClasses} overflow-hidden rounded-3xl`}>
              <div className="p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Sparkles size={19} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="font-semibold text-slate-900 dark:text-white">
                      {isArabic
                        ? "إدارة اشتراكك"
                        : "Manage Your Subscription"}
                    </h2>

                    <p className={`mt-1 text-sm leading-6 ${mutedTextClasses}`}>
                      {isArabic
                        ? "راجع المدفوعات والفواتير أو استكشف الخطط المتاحة."
                        : "Review your billing history or explore the available plans."}
                    </p>
                  </div>
                </div>

                {/* ACTION BUTTONS */}

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    to="/portal/billing"
                    className={`${primaryButtonClasses} group`}
                  >
                    <Receipt size={17} />

                    {isArabic ? "الفواتير والمدفوعات" : "Billing & Payments"}

                    <ArrowIcon
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link to="/" className={secondaryButtonClasses}>
                    <Sparkles size={17} />

                    {isArabic ? "استكشاف الخطط" : "Explore Plans"}

                    <ArrowIcon
                      size={16}
                      className="transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   DETAIL CARD
========================================================= */

function DetailCard({ icon, label, value }) {
  return (
    <div className={`${cardClasses} p-4 transition-colors sm:p-5`}>
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>

        <div className="min-w-0">
          <p className={`text-xs ${mutedTextClasses}`}>{label}</p>

          <p className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   EMPTY SUBSCRIPTION
========================================================= */

function EmptySubscription({ isArabic }) {
  return (
    <div
      className={`${cardClasses} rounded-3xl px-6 py-14 text-center sm:px-10 sm:py-16`}
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
        <CreditCard size={28} />
      </div>

      <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
        {isArabic ? "لا يوجد اشتراك حالي" : "No Active Subscription"}
      </h2>

      <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${mutedTextClasses}`}>
        {isArabic
          ? "ليس لديك اشتراك مدفوع حاليًا. يمكنك استكشاف الخطط المتاحة واختيار الخطة المناسبة لك."
          : "You don't have an active paid subscription yet. Explore the available plans and choose the one that fits your needs."}
      </p>

      <Link to="/" className={`${primaryButtonClasses} mt-6`}>
        {isArabic ? "استكشاف الخطط" : "Explore Plans"}

        {isArabic ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
      </Link>
    </div>
  );
}