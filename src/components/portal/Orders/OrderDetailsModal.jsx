import {
  X,
  Receipt,
  CreditCard,
  CalendarDays,
  Clock3,
  Download,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  DetailItem,
  AmountRow,
  TimelineItem,
} from "./OrdersUI";

export default function OrderDetailsModal({
  order,
  isArabic,
  onClose,
  onDownloadInvoice,
  formatDate,
  formatDateTime,
  formatTotal,
  formatPaymentMethod,
  getStatus,
  getTimeline,
}) {
  const status = getStatus(order?.status);
  const StatusIcon = status.icon;
  const timeline = getTimeline(order);

  const isSubscriptionActive = order?.subscriptionStatus === "paid";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-2xl"
        style={{
          backgroundColor: "var(--bg-card)",
          color: "var(--text-main)",
        }}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p
              className="text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {isArabic ? "تفاصيل الطلب" : "Order Details"}
            </p>

            <h2 className="mt-1 truncate text-xl font-bold sm:text-2xl">
              {order?.orderId || order?.id || "-"}
            </h2>

            <div className="mt-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
              >
                <StatusIcon size={14} />
                {status.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            style={{ color: "var(--text-muted)" }}
            aria-label={isArabic ? "إغلاق" : "Close"}
          >
            <X size={19} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7">
          <div className="space-y-6">
            {/* ORDER SUMMARY */}

            <section
              className="rounded-2xl p-5"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--bg-main) 55%, transparent)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                    color: "var(--primary-color)",
                  }}
                >
                  <Receipt size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isArabic ? "الخطة" : "Plan"}
                  </p>

                  <p className="mt-1 break-words text-lg font-bold">
                    {order?.plan || "-"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                    <span style={{ color: "var(--text-muted)" }}>
                      {isArabic ? "تاريخ الطلب:" : "Order Date:"}{" "}
                      <strong style={{ color: "var(--text-main)" }}>
                        {formatDate(order?.createdAt || order?.date)}
                      </strong>
                    </span>

                    {order?.planId && (
                      <span style={{ color: "var(--text-muted)" }}>
                        {isArabic ? "معرف الخطة:" : "Plan ID:"}{" "}
                        <strong style={{ color: "var(--text-main)" }}>
                          {order.planId}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* PAYMENT DETAILS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <CreditCard
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات الدفع" : "Payment Details"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "طريقة الدفع" : "Payment Method"}
                  value={formatPaymentMethod(order?.paymentMethod)}
                />

                <DetailItem
                  label={isArabic ? "حالة الدفع" : "Payment Status"}
                  value={
                    order?.subscriptionStatus === "paid"
                      ? isArabic
                        ? "مدفوع"
                        : "Paid"
                      : order?.status || "-"
                  }
                />

                <DetailItem
                  label={isArabic ? "رقم المعاملة" : "Transaction ID"}
                  value={order?.transactionId || "-"}
                />

                <DetailItem
                  label={isArabic ? "تاريخ الدفع" : "Payment Date"}
                  value={formatDateTime(
                    order?.paidAt || order?.createdAt,
                  )}
                />
              </div>
            </section>

            {/* AMOUNTS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <Receipt
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "ملخص المبلغ" : "Amount Summary"}
                </h3>
              </div>

              <div
                className="rounded-2xl p-5"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--bg-main) 55%, transparent)",
                }}
              >
                <AmountRow
                  label={isArabic ? "المبلغ الأساسي" : "Subtotal"}
                  value={formatTotal(order?.subtotal)}
                />

                <div className="mt-3">
                  <AmountRow
                    label={isArabic ? "الخصم" : "Discount"}
                    value={`-${formatTotal(order?.discount)}`}
                    muted
                  />
                </div>

                <div
                  className="my-3 h-px"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--text-muted) 12%, transparent)",
                  }}
                />

                <AmountRow
                  label={isArabic ? "الإجمالي" : "Total"}
                  value={formatTotal(order?.total)}
                  strong
                />
              </div>
            </section>

            {/* ORDER INFORMATION */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <CalendarDays
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات الطلب" : "Order Information"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "رقم الطلب" : "Order ID"}
                  value={order?.orderId || order?.id || "-"}
                />

                <DetailItem
                  label={isArabic ? "رقم الفاتورة" : "Invoice ID"}
                  value={order?.invoiceId || "-"}
                />

                <DetailItem
                  label={isArabic ? "البريد الإلكتروني" : "Customer Email"}
                  value={
                    order?.customerEmail || order?.customer?.email || "-"
                  }
                />

                <DetailItem
                  label={isArabic ? "حالة الاشتراك" : "Subscription Status"}
                  value={
                    isSubscriptionActive
                      ? isArabic
                        ? "نشط"
                        : "Active"
                      : isArabic
                        ? "غير نشط"
                        : "Inactive"
                  }
                />
              </div>
            </section>

            {/* TIMELINE */}

            <section>
              <div className="mb-4 flex items-center gap-2">
                <Clock3
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "حالة الطلب" : "Order Status"}
                </h3>
              </div>

              {timeline.map((item, index) => (
                <TimelineItem
                  key={`${item.title}-${index}`}
                  item={item}
                  isLast={index === timeline.length - 1}
                />
              ))}
            </section>

            {/* ACTIONS */}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:justify-end">
              {isSubscriptionActive && (
                <Link
                  to="/portal/subscription"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                  style={{ color: "var(--primary-color)" }}
                >
                  <ExternalLink size={16} />
                  {isArabic ? "عرض الاشتراك" : "View Subscription"}
                </Link>
              )}

              <button
                type="button"
                onClick={onDownloadInvoice}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                <Download size={17} />
                {isArabic ? "تحميل الفاتورة" : "Download Invoice"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}