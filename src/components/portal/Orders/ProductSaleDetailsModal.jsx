import {
  X,
  Package,
  CreditCard,
  Receipt,
  FileText,
  Clock3,
} from "lucide-react";

import {
  DetailItem,
  AmountRow,
  TimelineItem,
} from "./OrdersUI";

export default function ProductSaleDetailsModal({
  sale,
  isArabic,
  onClose,
  formatDate,
  formatDateTime,
  formatTotal,
  formatPaymentMethod,
  getStatus,
  getTimeline,
}) {
  const status = getStatus(sale?.status);
  const StatusIcon = status.icon;
  const timeline = getTimeline(sale);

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
              {isArabic ? "تفاصيل شراء المنتج" : "Product Purchase Details"}
            </p>

            <h2 className="mt-1 truncate text-xl font-bold sm:text-2xl">
              {sale?.productName || "-"}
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
            {/* PRODUCT SUMMARY */}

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
                  <Package size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isArabic ? "المنتج" : "Product"}
                  </p>

                  <p className="mt-1 break-words text-lg font-bold">
                    {sale?.productName || "-"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                    <span style={{ color: "var(--text-muted)" }}>
                      {isArabic ? "تاريخ الشراء:" : "Purchase Date:"}{" "}
                      <strong style={{ color: "var(--text-main)" }}>
                        {formatDate(sale?.soldAt)}
                      </strong>
                    </span>

                    <span style={{ color: "var(--text-muted)" }}>
                      {isArabic ? "الكمية:" : "Quantity:"}{" "}
                      <strong style={{ color: "var(--text-main)" }}>
                        {sale?.quantity || 0}
                      </strong>
                    </span>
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
                  value={formatPaymentMethod(sale?.paymentMethod)}
                />

                <DetailItem
                  label={isArabic ? "حالة الدفع" : "Payment Status"}
                  value={isArabic ? "مدفوع" : "Paid"}
                />

                <DetailItem
                  label={isArabic ? "تاريخ الدفع" : "Payment Date"}
                  value={formatDateTime(sale?.soldAt)}
                />

                <DetailItem
                  label={isArabic ? "رقم العملية" : "Sale ID"}
                  value={sale?.id || "-"}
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
                  label={isArabic ? "سعر الوحدة" : "Unit Price"}
                  value={formatTotal(sale?.unitPrice)}
                />

                <div className="mt-3">
                  <AmountRow
                    label={isArabic ? "الكمية" : "Quantity"}
                    value={sale?.quantity || 0}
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
                  value={formatTotal(sale?.total)}
                  strong
                />
              </div>
            </section>

            {/* SALE INFORMATION */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <FileText
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات العملية" : "Sale Information"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "اسم المنتج" : "Product"}
                  value={sale?.productName || "-"}
                />

                <DetailItem
                  label={isArabic ? "الكمية" : "Quantity"}
                  value={sale?.quantity || 0}
                />

                <DetailItem
                  label={isArabic ? "البريد الإلكتروني" : "Customer Email"}
                  value={sale?.customerEmail || "-"}
                />

                <DetailItem
                  label={isArabic ? "معرف العملية" : "Sale ID"}
                  value={sale?.id || "-"}
                />
              </div>

              {sale?.notes && (
                <div
                  className="mt-3 rounded-xl px-4 py-3"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--bg-main) 55%, transparent)",
                  }}
                >
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isArabic ? "ملاحظات" : "Notes"}
                  </p>

                  <p
                    className="mt-1 break-words text-sm font-medium"
                    style={{ color: "var(--text-main)" }}
                  >
                    {sale.notes}
                  </p>
                </div>
              )}
            </section>

            {/* TIMELINE */}

            <section>
              <div className="mb-4 flex items-center gap-2">
                <Clock3
                  size={17}
                  style={{ color: "var(--primary-color)" }}
                />

                <h3 className="font-bold">
                  {isArabic ? "حالة العملية" : "Purchase Status"}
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

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                style={{ color: "var(--primary-color)" }}
              >
                <X size={17} />
                {isArabic ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}