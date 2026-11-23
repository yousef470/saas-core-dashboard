import { Link } from "react-router-dom";
import {
  CreditCard,
  Receipt,
  DollarSign,
  CalendarDays,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  XCircle,
  Package,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getCustomerProductSales } from "../../services/customerProductSaleService";
import { generateInvoice } from "../../services/checkout/invoiceService";

export default function Billing() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const isArabic = lang === "ar";
  const userId = user?.id;

  const customerEmail = user?.email
    ?.trim()
    .toLowerCase();

  // Guest Customer data comes exclusively from mock portal data.
  const guestPortalData = isGuest
    ? user?.portalData || {}
    : {};

  /* =========================
     SUBSCRIPTION ORDERS
  ========================= */

  const subscriptionOrders = isGuest
    ? (guestPortalData.orders || []).map((order) => ({
        ...order,
        type: "subscription",
      }))
    : customerEmail
      ? getOrders()
          .filter(
            (order) =>
              order?.customerEmail
                ?.trim()
                .toLowerCase() === customerEmail
          )
          .map((order) => ({
            ...order,
            type: "subscription",
          }))
      : [];

  /* =========================
     PRODUCT SALES
  ========================= */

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
              String(sale?.customerId) ===
              String(userId)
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

  /* =========================
     ALL PAYMENTS
  ========================= */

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

  const handleDownloadInvoice = (order) => {
    if (
      !order ||
      order?.type === "product"
    ) {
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

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download = `${
      invoice.invoiceNumber || "invoice"
    }.html`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const totalPaid = payments.reduce(
    (sum, payment) => {
      if (
        payment?.status !== "Completed"
      ) {
        return sum;
      }

      const value = Number(
        String(
          payment?.total || 0
        ).replace("$", "")
      );

      return (
        sum +
        (Number.isNaN(value) ? 0 : value)
      );
    },
    0
  );

  const paidPayments = payments.filter(
    (payment) =>
      payment?.status === "Completed"
  );

  const latestPayment =
    paidPayments[0] || null;

  const ArrowIcon = isArabic
    ? ArrowLeft
    : ArrowRight;

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (
      Number.isNaN(parsedDate.getTime())
    ) {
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
      cash: isArabic
        ? "نقدي"
        : "Cash",

      card: isArabic
        ? "بطاقة"
        : "Card",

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

    return (
      value.charAt(0).toUpperCase() +
      value.slice(1)
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-8">

        {/* =========================
            HEADER
        ========================== */}

        <div>
          <p
            className="text-sm font-medium"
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
            {isArabic
              ? "الفواتير والدفع"
              : "Billing"}
          </h1>

          <p
            className="mt-2 max-w-2xl text-sm leading-6"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic
              ? "راجع سجل المدفوعات والفواتير المرتبطة بحسابك."
              : "Review your payment history and billing activity."}
          </p>
        </div>

        {/* =========================
            BILLING OVERVIEW
        ========================== */}

        <section>
          <div className="mb-4">
            <h2
              className="text-lg font-semibold"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic
                ? "نظرة عامة"
                : "Billing Overview"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <BillingStat
              title={
                isArabic
                  ? "إجمالي المدفوعات"
                  : "Total Paid"
              }
              value={`$${totalPaid.toFixed(2)}`}
              icon={
                <DollarSign size={19} />
              }
            />

            <BillingStat
              title={
                isArabic
                  ? "عمليات الدفع"
                  : "Payments"
              }
              value={paidPayments.length}
              icon={<Receipt size={19} />}
            />

            <BillingStat
              title={
                isArabic
                  ? "آخر دفعة"
                  : "Last Payment"
              }
              value={
                latestPayment
                  ? `$${Number(
                      latestPayment.total || 0
                    ).toFixed(2)}`
                  : "$0.00"
              }
              icon={
                <CreditCard size={19} />
              }
            />
          </div>
        </section>

        {/* =========================
            LATEST PAYMENT
        ========================== */}

        {latestPayment && (
          <section
            className="relative overflow-hidden rounded-3xl"
            style={{
              backgroundColor:
                "var(--bg-card)",
              boxShadow:
                "0 8px 30px rgba(15, 23, 42, 0.05)",
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background:
                  "linear-gradient(90deg, #10b981, #34d399)",
              }}
            />

            <div className="p-6 sm:p-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                {/* PAYMENT INFO */}

                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, #10b981 10%, transparent)",
                      color: "#059669",
                    }}
                  >
                    {latestPayment.type ===
                    "product" ? (
                      <Package size={23} />
                    ) : (
                      <CheckCircle2
                        size={23}
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{
                          color:
                            "var(--text-muted)",
                        }}
                      >
                        {isArabic
                          ? "آخر دفعة"
                          : "Latest Payment"}
                      </p>

                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {isArabic
                          ? "مكتملة"
                          : "Completed"}
                      </span>
                    </div>

                    <h2
                      className="mt-1 truncate text-lg font-bold sm:text-xl"
                      style={{
                        color:
                          "var(--text-main)",
                      }}
                    >
                      {latestPayment.type ===
                      "product"
                        ? latestPayment.productName ||
                          "-"
                        : latestPayment.plan ||
                          "-"}
                    </h2>

                    <p
                      className="mt-1 text-xs"
                      style={{
                        color:
                          "var(--text-muted)",
                      }}
                    >
                      {formatDate(
                        latestPayment.createdAt ||
                          latestPayment.date ||
                          latestPayment.soldAt
                      )}
                    </p>
                  </div>
                </div>

                {/* AMOUNT */}

                <div
                  className={`${
                    isArabic
                      ? "text-right sm:text-left"
                      : "text-left sm:text-right"
                  }`}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{
                      color:
                        "var(--text-main)",
                    }}
                  >
                    $
                    {Number(
                      latestPayment.total || 0
                    ).toFixed(2)}
                  </p>

                  <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {isArabic
                      ? "تم الدفع بنجاح"
                      : "Payment completed"}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================
            PAYMENT HISTORY
        ========================== */}

        <section>
          <div className="mb-4">
            <h2
              className="text-lg font-semibold"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic
                ? "سجل المدفوعات"
                : "Payment History"}
            </h2>

            <p
              className="mt-1 text-sm"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {isArabic
                ? "جميع عمليات الدفع المرتبطة بحسابك، بما في ذلك الاشتراكات ومبيعات المنتجات."
                : "All payments associated with your account, including subscriptions and product purchases."}
            </p>
          </div>

          {payments.length === 0 ? (
            <EmptyBilling
              isArabic={isArabic}
            />
          ) : (
            <div
              className="overflow-hidden rounded-2xl"
              style={{
                backgroundColor:
                  "var(--bg-card)",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.045)",
              }}
            >
              {/* DESKTOP */}

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full">
                  <thead>
                    <tr
                      style={{
                        backgroundColor:
                          "var(--bg-main)",
                      }}
                    >
                      <TableHeader>
                        {isArabic
                          ? "العملية"
                          : "Transaction"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic
                          ? "التفاصيل"
                          : "Details"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic
                          ? "التاريخ"
                          : "Date"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic
                          ? "طريقة الدفع"
                          : "Payment Method"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic
                          ? "المبلغ"
                          : "Amount"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic
                          ? "الحالة"
                          : "Status"}
                      </TableHeader>
                    </tr>
                  </thead>

                  <tbody>
                    {payments.map((payment) => (
                      <PaymentRow
                        key={`${payment.type}-${payment.id}`}
                        payment={payment}
                        isArabic={isArabic}
                        formatDate={formatDate}
                        formatPaymentMethod={
                          formatPaymentMethod
                        }
                        onDownloadInvoice={
                          handleDownloadInvoice
                        }
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE */}

              <div
                className="divide-y md:hidden"
                style={{
                  borderColor:
                    "var(--border-color)",
                }}
              >
                {payments.map((payment) => (
                  <MobilePaymentCard
                    key={`${payment.type}-${payment.id}`}
                    payment={payment}
                    isArabic={isArabic}
                    formatDate={formatDate}
                    formatPaymentMethod={
                      formatPaymentMethod
                    }
                    onDownloadInvoice={
                      handleDownloadInvoice
                    }
                  />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* =========================
            SUBSCRIPTION LINK
        ========================== */}

        <div className="flex">
          <Link
            to="/portal/subscription"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all hover:opacity-90"
            style={{
              color: "var(--primary-color)",
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
            }}
          >
            <CreditCard size={17} />

            {isArabic
              ? "عرض الاشتراك"
              : "View Subscription"}

            <ArrowIcon size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function BillingStat({
  title,
  value,
  icon,
}) {
  return (
    <div
      className="rounded-2xl px-4 py-4"
      style={{
        backgroundColor:
          "var(--bg-card)",
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            background:
              "color-mix(in srgb, var(--primary-color) 9%, transparent)",
            color:
              "var(--primary-color)",
          }}
        >
          {icon}
        </div>

        <div className="min-w-0">
          <p
            className="text-xs"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {title}
          </p>

          <p
            className="mt-1 text-base font-semibold"
            style={{
              color:
                "var(--text-main)",
            }}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function TableHeader({ children }) {
  return (
    <th
      className="whitespace-nowrap px-5 py-4 text-start text-xs font-semibold uppercase tracking-wider"
      style={{
        color: "var(--text-muted)",
      }}
    >
      {children}
    </th>
  );
}

function PaymentRow({
  payment,
  isArabic,
  formatDate,
  formatPaymentMethod,
  onDownloadInvoice,
}) {
  const isProduct =
    payment?.type === "product";

  return (
    <tr
      className="transition-colors"
      style={{
        borderTop:
          "1px solid var(--border-color)",
      }}
    >
      {/* TRANSACTION */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
              color:
                "var(--primary-color)",
            }}
          >
            {isProduct ? (
              <Package size={17} />
            ) : (
              <Receipt size={17} />
            )}
          </div>

          <div className="min-w-0">
            <span
              className="block text-sm font-semibold"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isProduct
                ? isArabic
                  ? "شراء منتج"
                  : "Product Purchase"
                : isArabic
                  ? "اشتراك"
                  : "Subscription"}
            </span>

            <span
              className="mt-0.5 block max-w-40 truncate text-xs"
              style={{
                color:
                  "var(--text-muted)",
              }}
            >
              {payment.orderId ||
                payment.id ||
                "-"}
            </span>
          </div>
        </div>
      </td>

      {/* DETAILS */}

      <td className="px-5 py-4">
        {isProduct ? (
          <div>
            <p
              className="text-sm font-medium"
              style={{
                color: "var(--text-main)",
              }}
            >
              {payment.productName ||
                "-"}
            </p>

            <p
              className="mt-1 text-xs"
              style={{
                color:
                  "var(--text-muted)",
              }}
            >
              {isArabic
                ? `الكمية: ${payment.quantity || 0} • سعر الوحدة: $${Number(payment.unitPrice || 0).toFixed(2)}`
                : `Qty: ${payment.quantity || 0} • Unit Price: $${Number(payment.unitPrice || 0).toFixed(2)}`}
            </p>
          </div>
        ) : (
          <span
            className="text-sm"
            style={{
              color: "var(--text-main)",
            }}
          >
            {payment.plan || "-"}
          </span>
        )}
      </td>

      {/* DATE */}

      <td className="px-5 py-4">
        <div
          className="flex items-center gap-2 whitespace-nowrap text-sm"
          style={{
            color: "var(--text-muted)",
          }}
        >
          <CalendarDays size={15} />

          {formatDate(
            payment.createdAt ||
              payment.date ||
              payment.soldAt
          )}
        </div>
      </td>

      {/* PAYMENT METHOD */}

      <td className="px-5 py-4">
        <span
          className="text-sm"
          style={{
            color: "var(--text-muted)",
          }}
        >
          {formatPaymentMethod(
            payment.paymentMethod
          )}
        </span>
      </td>

      {/* AMOUNT */}

      <td className="px-5 py-4">
        <span
          className="text-sm font-semibold"
          style={{
            color: "var(--text-main)",
          }}
        >
          $
          {Number(
            payment.total || 0
          ).toFixed(2)}
        </span>
      </td>

      {/* STATUS */}

      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <StatusBadge
            status={payment.status}
            isArabic={isArabic}
          />

          {!isProduct && (
            <button
              type="button"
              onClick={() =>
                onDownloadInvoice(payment)
              }
              className="rounded-lg p-1.5 transition-opacity hover:opacity-70"
              title={
                isArabic
                  ? "تحميل الفاتورة"
                  : "Download Invoice"
              }
              style={{
                color:
                  "var(--primary-color)",
              }}
            >
              <Receipt size={15} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

function MobilePaymentCard({
  payment,
  isArabic,
  formatDate,
  formatPaymentMethod,
  onDownloadInvoice,
}) {
  const isProduct =
    payment?.type === "product";

  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
              color:
                "var(--primary-color)",
            }}
          >
            {isProduct ? (
              <Package size={18} />
            ) : (
              <Receipt size={18} />
            )}
          </div>

          <div className="min-w-0">
            <p
              className="font-semibold"
              style={{
                color:
                  "var(--text-main)",
              }}
            >
              {isProduct
                ? isArabic
                  ? "شراء منتج"
                  : "Product Purchase"
                : payment.plan || "-"}
            </p>

            <p
              className="mt-1 text-sm"
              style={{
                color:
                  "var(--text-muted)",
              }}
            >
              {isProduct
                ? payment.productName ||
                  "-"
                : payment.orderId ||
                  payment.id ||
                  "-"}
            </p>
          </div>
        </div>

        <StatusBadge
          status={payment.status}
          isArabic={isArabic}
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">

        {/* AMOUNT */}

        <div>
          <p
            className="text-xs"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {isArabic
              ? "المبلغ"
              : "Amount"}
          </p>

          <p
            className="mt-1 font-bold"
            style={{
              color:
                "var(--text-main)",
            }}
          >
            $
            {Number(
              payment.total || 0
            ).toFixed(2)}
          </p>
        </div>

        {/* DATE */}

        <div>
          <p
            className="text-xs"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {isArabic
              ? "التاريخ"
              : "Date"}
          </p>

          <p
            className="mt-1 text-sm"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {formatDate(
              payment.createdAt ||
                payment.date ||
                payment.soldAt
            )}
          </p>
        </div>

        {/* PRODUCT DETAILS */}

        {isProduct && (
          <>
            <div>
              <p
                className="text-xs"
                style={{
                  color:
                    "var(--text-muted)",
                }}
              >
                {isArabic
                  ? "الكمية"
                  : "Quantity"}
              </p>

              <p
                className="mt-1 text-sm font-medium"
                style={{
                  color:
                    "var(--text-main)",
                }}
              >
                {payment.quantity ||
                  0}
              </p>
            </div>

            <div>
              <p
                className="text-xs"
                style={{
                  color:
                    "var(--text-muted)",
                }}
              >
                {isArabic
                  ? "سعر الوحدة"
                  : "Unit Price"}
              </p>

              <p
                className="mt-1 text-sm font-medium"
                style={{
                  color:
                    "var(--text-main)",
                }}
              >
                $
                {Number(
                  payment.unitPrice || 0
                ).toFixed(2)}
              </p>
            </div>
          </>
        )}

        {/* PAYMENT METHOD */}

        <div className="col-span-2">
          <p
            className="text-xs"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {isArabic
              ? "طريقة الدفع"
              : "Payment Method"}
          </p>

          <p
            className="mt-1 text-sm"
            style={{
              color:
                "var(--text-muted)",
            }}
          >
            {formatPaymentMethod(
              payment.paymentMethod
            )}
          </p>
        </div>

        {/* INVOICE */}

        {!isProduct && (
          <div className="col-span-2">
            <button
              type="button"
              onClick={() =>
                onDownloadInvoice(payment)
              }
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                color:
                  "var(--primary-color)",
                background:
                  "color-mix(in srgb, var(--primary-color) 8%, transparent)",
              }}
            >
              <Receipt size={15} />

              {isArabic
                ? "تحميل الفاتورة"
                : "Download Invoice"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({
  status,
  isArabic,
}) {
  const normalizedStatus = String(
    status || ""
  ).toLowerCase();

  if (
    normalizedStatus === "completed"
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 size={14} />

        {isArabic
          ? "مكتمل"
          : "Completed"}
      </span>
    );
  }

  if (
    normalizedStatus === "pending"
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
        <Clock3 size={14} />

        {isArabic
          ? "معلق"
          : "Pending"}
      </span>
    );
  }

  if (
    normalizedStatus === "cancelled"
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
        <XCircle size={14} />

        {isArabic
          ? "ملغي"
          : "Cancelled"}
      </span>
    );
  }

  return (
    <span
      className="inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--text-muted) 10%, transparent)",
        color: "var(--text-muted)",
      }}
    >
      {status || "-"}
    </span>
  );
}

function EmptyBilling({ isArabic }) {
  return (
    <div
      className="rounded-2xl px-6 py-14 text-center"
      style={{
        backgroundColor:
          "var(--bg-card)",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      <div
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{
          background:
            "color-mix(in srgb, var(--primary-color) 9%, transparent)",
          color:
            "var(--primary-color)",
        }}
      >
        <Receipt size={25} />
      </div>

      <h2
        className="mt-5 text-lg font-semibold"
        style={{
          color: "var(--text-main)",
        }}
      >
        {isArabic
          ? "لا توجد مدفوعات حتى الآن"
          : "No payments yet"}
      </h2>

      <p
        className="mx-auto mt-2 max-w-md text-sm leading-6"
        style={{
          color:
            "var(--text-muted)",
        }}
      >
        {isArabic
          ? "ستظهر هنا عمليات الدفع والفواتير الخاصة باشتراكاتك ومشترياتك."
          : "Your subscription payments and product purchases will appear here."}
      </p>
    </div>
  );
}