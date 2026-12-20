import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getPricing } from "../../services/pricingService";
import { getCustomers } from "../../services/crmService";

import SubscriptionUI from "../../components/portal/Subscription/SubscriptionUI";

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
    <SubscriptionUI
      isArabic={isArabic}
      hasSubscription={hasSubscription}
      planName={planName}
      planPrice={planPrice}
      hasRealSubscription={hasRealSubscription}
      purchaseDate={purchaseDate}
      orderId={orderId}
      paymentMethod={paymentMethod}
      formatDate={formatDate}
    />
  );
}