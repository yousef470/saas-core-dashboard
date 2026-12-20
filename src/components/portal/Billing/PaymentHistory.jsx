import {
  Receipt,
  Package,
  CalendarDays,
} from "lucide-react";

import {
  TableHeader,
  StatusBadge,
  EmptyBilling,
} from "./BillingUI";

function PaymentRow({
  payment,
  isArabic,
  formatDate,
  formatPaymentMethod,
  onDownloadInvoice,
}) {
  const isProduct = payment?.type === "product";

  return (
    <tr
      className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/20"
      style={{
        borderTop: "1px solid var(--border-color)",
      }}
    >
      {/* TRANSACTION */}

      <td className="px-4 py-4 lg:px-5">
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-xl
            "
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
              color: "var(--primary-color)",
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
              className="block whitespace-nowrap text-sm font-semibold"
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
                color: "var(--text-muted)",
              }}
            >
              {payment.orderId || payment.id || "-"}
            </span>
          </div>
        </div>
      </td>

      {/* DETAILS */}

      <td className="px-4 py-4 lg:px-5">
        {isProduct ? (
          <div className="min-w-0">
            <p
              className="max-w-48 truncate text-sm font-medium"
              style={{
                color: "var(--text-main)",
              }}
            >
              {payment.productName || "-"}
            </p>

            <p
              className="mt-1 whitespace-nowrap text-xs"
              style={{
                color: "var(--text-muted)",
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

      <td className="px-4 py-4 lg:px-5">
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

      <td className="px-4 py-4 lg:px-5">
        <span
          className="whitespace-nowrap text-sm"
          style={{
            color: "var(--text-muted)",
          }}
        >
          {formatPaymentMethod(payment.paymentMethod)}
        </span>
      </td>

      {/* AMOUNT */}

      <td className="px-4 py-4 lg:px-5">
        <span
          className="whitespace-nowrap text-sm font-semibold"
          style={{
            color: "var(--text-main)",
          }}
        >
          ${Number(payment.total || 0).toFixed(2)}
        </span>
      </td>

      {/* STATUS */}

      <td className="px-4 py-4 lg:px-5">
        <div className="flex items-center gap-2">
          <StatusBadge
            status={payment.status}
            isArabic={isArabic}
          />

          {!isProduct && (
            <button
              type="button"
              onClick={() => onDownloadInvoice(payment)}
              className="shrink-0 rounded-lg p-1.5 transition-opacity hover:opacity-70"
              title={
                isArabic
                  ? "تحميل الفاتورة"
                  : "Download Invoice"
              }
              aria-label={
                isArabic
                  ? "تحميل الفاتورة"
                  : "Download Invoice"
              }
              style={{
                color: "var(--primary-color)",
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
  const isProduct = payment?.type === "product";

  return (
    <div className="min-w-0 p-4 sm:p-5">
      <div className="flex min-w-0 items-start justify-between gap-3">

        {/* PAYMENT INFO */}

        <div className="flex min-w-0 items-center gap-3">
          <div
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-xl
            "
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 8%, transparent)",
              color: "var(--primary-color)",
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
              className="break-words text-sm font-semibold"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isProduct
                ? isArabic
                  ? "شراء منتج"
                  : "Product Purchase"
                : payment.plan || "-"}
            </p>

            <p
              className="mt-1 break-all text-xs"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {isProduct
                ? payment.productName || "-"
                : payment.orderId || payment.id || "-"}
            </p>
          </div>
        </div>

        <StatusBadge
          status={payment.status}
          isArabic={isArabic}
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5">

        {/* AMOUNT */}

        <div className="min-w-0">
          <p
            className="text-xs"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic ? "المبلغ" : "Amount"}
          </p>

          <p
            className="mt-1 break-words text-sm font-bold sm:text-base"
            style={{
              color: "var(--text-main)",
            }}
          >
            ${Number(payment.total || 0).toFixed(2)}
          </p>
        </div>

        {/* DATE */}

        <div className="min-w-0">
          <p
            className="text-xs"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic ? "التاريخ" : "Date"}
          </p>

          <p
            className="mt-1 break-words text-xs sm:text-sm"
            style={{
              color: "var(--text-muted)",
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
            <div className="min-w-0">
              <p
                className="text-xs"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {isArabic ? "الكمية" : "Quantity"}
              </p>

              <p
                className="mt-1 text-sm font-medium"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {payment.quantity || 0}
              </p>
            </div>

            <div className="min-w-0">
              <p
                className="text-xs"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {isArabic ? "سعر الوحدة" : "Unit Price"}
              </p>

              <p
                className="mt-1 break-words text-sm font-medium"
                style={{
                  color: "var(--text-main)",
                }}
              >
                ${Number(payment.unitPrice || 0).toFixed(2)}
              </p>
            </div>
          </>
        )}

        {/* PAYMENT METHOD */}

        <div className="col-span-2 min-w-0">
          <p
            className="text-xs"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic ? "طريقة الدفع" : "Payment Method"}
          </p>

          <p
            className="mt-1 break-words text-sm"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {formatPaymentMethod(payment.paymentMethod)}
          </p>
        </div>

        {/* INVOICE */}

        {!isProduct && (
          <div className="col-span-2">
            <button
              type="button"
              onClick={() => onDownloadInvoice(payment)}
              className="
                inline-flex
                min-h-10
                max-w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                px-3
                py-2
                text-xs
                font-semibold
                transition-opacity
                hover:opacity-80
                sm:text-sm
              "
              style={{
                color: "var(--primary-color)",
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

export default function PaymentHistory({
  payments,
  isArabic,
  formatDate,
  formatPaymentMethod,
  onDownloadInvoice,
}) {
  return (
    <section className="min-w-0">
      <div className="mb-4">
        <h2
          className="text-base font-semibold sm:text-lg"
          style={{
            color: "var(--text-main)",
          }}
        >
          {isArabic ? "سجل المدفوعات" : "Payment History"}
        </h2>

        <p
          className="mt-1 text-xs leading-6 sm:text-sm"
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
        <EmptyBilling isArabic={isArabic} />
      ) : (
        <div
          className="
            min-w-0
            overflow-hidden
            rounded-2xl
          "
          style={{
            backgroundColor: "var(--bg-card)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.045)",
          }}
        >
          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--bg-main)",
                  }}
                >
                  <TableHeader>
                    {isArabic ? "العملية" : "Transaction"}
                  </TableHeader>

                  <TableHeader>
                    {isArabic ? "التفاصيل" : "Details"}
                  </TableHeader>

                  <TableHeader>
                    {isArabic ? "التاريخ" : "Date"}
                  </TableHeader>

                  <TableHeader>
                    {isArabic ? "طريقة الدفع" : "Payment Method"}
                  </TableHeader>

                  <TableHeader>
                    {isArabic ? "المبلغ" : "Amount"}
                  </TableHeader>

                  <TableHeader>
                    {isArabic ? "الحالة" : "Status"}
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
                    formatPaymentMethod={formatPaymentMethod}
                    onDownloadInvoice={onDownloadInvoice}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}

          <div
            className="divide-y md:hidden"
            style={{
              borderColor: "var(--border-color)",
            }}
          >
            {payments.map((payment) => (
              <MobilePaymentCard
                key={`${payment.type}-${payment.id}`}
                payment={payment}
                isArabic={isArabic}
                formatDate={formatDate}
                formatPaymentMethod={formatPaymentMethod}
                onDownloadInvoice={onDownloadInvoice}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}