import { Link } from "react-router-dom";

import {
  CreditCard,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";

import { getCustomerProductSales } from "../../services/customerProductSaleService";

import { generateInvoice } from "../../services/checkout/invoiceService";

import BillingOverview from "../../components/portal/Billing/BillingOverview";

import LatestPayment from "../../components/portal/Billing/LatestPayment";

import PaymentHistory from "../../components/portal/Billing/PaymentHistory";

export default function Billing() {
  const { user, isGuest } = useAuth();

  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const userId = user?.id;

  const customerEmail = user?.email?.trim().toLowerCase();

  // =========================================================
  // GUEST DATA
  // =========================================================

  const guestPortalData = isGuest
    ? user?.portalData || {}
    : {};

  // =========================================================
  // SUBSCRIPTION ORDERS
  // =========================================================

  const subscriptionOrders = isGuest
    ? (guestPortalData.orders || []).map((order) => ({
        ...order,
        type: "subscription",
      }))
    : customerEmail
      ? getOrders()
          .filter(
            (order) =>
              order?.customerEmail?.trim().toLowerCase() ===
              customerEmail
          )
          .map((order) => ({
            ...order,
            type: "subscription",
          }))
      : [];

  // =========================================================
  // PRODUCT SALES
  // =========================================================

  const productSales = isGuest
    ? (guestPortalData.productSales || []).map((sale) => ({
        ...sale,
        type: "product",
        orderId: sale?.id,
        id: sale?.id,
        status: sale?.status || "Completed",
        createdAt: sale?.soldAt,
      }))
    : userId
      ? getCustomerProductSales()
          .filter(
            (sale) =>
              String(sale?.customerId) === String(userId)
          )
          .map((sale) => ({
            ...sale,
            type: "product",
            orderId: sale?.id,
            id: sale?.id,
            status: "Completed",
            createdAt: sale?.soldAt,
          }))
      : [];

  // =========================================================
  // ALL PAYMENTS
  // =========================================================

  const payments = [
    ...subscriptionOrders,
    ...productSales,
  ].sort(
    (a, b) =>
      new Date(
        b?.createdAt ||
          b?.date ||
          b?.soldAt ||
          0
      ) -
      new Date(
        a?.createdAt ||
          a?.date ||
          a?.soldAt ||
          0
      )
  );

  // =========================================================
  // DOWNLOAD INVOICE
  // =========================================================

  const handleDownloadInvoice = (order) => {
    if (!order || order?.type === "product") {
      return;
    }

    const invoice = generateInvoice(order);

    if (!invoice?.html) {
      return;
    }

    const blob = new Blob(
      [invoice.html],
      {
        type: "text/html;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `${
      invoice.invoiceNumber || "invoice"
    }.html`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // =========================================================
  // PAYMENT TOTALS
  // =========================================================

  const totalPaid = payments.reduce(
    (sum, payment) => {
      if (payment?.status !== "Completed") {
        return sum;
      }

      const value = Number(
        String(payment?.total || 0).replace("$", "")
      );

      return sum + (Number.isNaN(value) ? 0 : value);
    },
    0
  );

  const paidPayments = payments.filter(
    (payment) => payment?.status === "Completed"
  );

  const latestPayment = paidPayments[0] || null;

  // =========================================================
  // HELPERS
  // =========================================================

  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      isArabic ? "ar-EG" : "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      }
    );
  };

  const formatPaymentMethod = (method) => {
    if (!method) return "-";

    const value = String(method);

    const labels = {
      cash: isArabic ? "نقدي" : "Cash",

      card: isArabic ? "بطاقة" : "Card",

      bank_transfer: isArabic
        ? "تحويل بنكي"
        : "Bank Transfer",

      wallet: isArabic
        ? "محفظة إلكترونية"
        : "Wallet",

      paypal: "PayPal",

      stripe: "Stripe",
    };

    if (labels[value]) {
      return labels[value];
    }

    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div
      className="
        mx-auto
        w-full
        max-w-6xl
        min-w-0
        px-3
        py-5
        sm:px-6
        sm:py-6
        lg:px-8
      "
    >
      <div className="min-w-0 space-y-6 sm:space-y-8">

        {/* HEADER */}

        <div className="min-w-0">
          <p
            className="text-xs font-medium sm:text-sm"
            style={{
              color: "var(--primary-color)",
            }}
          >
            {isArabic
              ? "إدارة الحساب"
              : "Account Management"}
          </p>

          <h1
            className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{
              color: "var(--text-main)",
            }}
          >
            {isArabic ? "الفواتير والدفع" : "Billing"}
          </h1>

          <p
            className="mt-2 max-w-2xl text-xs leading-6 sm:text-sm"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic
              ? "راجع سجل المدفوعات والفواتير المرتبطة بحسابك."
              : "Review your payment history and billing activity."}
          </p>
        </div>

        {/* BILLING OVERVIEW */}

        <BillingOverview
          isArabic={isArabic}
          totalPaid={totalPaid}
          paidPayments={paidPayments}
          latestPayment={latestPayment}
        />

        {/* LATEST PAYMENT */}

        <LatestPayment
          latestPayment={latestPayment}
          isArabic={isArabic}
          formatDate={formatDate}
        />

        {/* PAYMENT HISTORY */}

        <PaymentHistory
          payments={payments}
          isArabic={isArabic}
          formatDate={formatDate}
          formatPaymentMethod={formatPaymentMethod}
          onDownloadInvoice={handleDownloadInvoice}
        />

        {/* SUBSCRIPTION LINK */}

        <div className="flex min-w-0">
          <Link
            to="/portal/subscription"
            className="
              inline-flex
              min-h-11
              max-w-full
              items-center
              gap-2
              rounded-xl
              px-3
              py-3
              text-xs
              font-semibold
              transition-all
              hover:opacity-90
              sm:px-4
              sm:text-sm
            "
            style={{
              color: "var(--primary-color)",
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
            }}
          >
            <CreditCard size={17} className="shrink-0" />

            <span>
              {isArabic
                ? "عرض الاشتراك"
                : "View Subscription"}
            </span>

            <ArrowIcon size={16} className="shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}