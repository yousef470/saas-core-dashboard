import {
  ShoppingBag,
  Package,
  CalendarDays,
  DollarSign,
} from "lucide-react";

export default function CustomerProductSales({
  productSales,
  lang,
}) {
  const isArabic = lang === "ar";

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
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

  const formatPrice = (value) => {
    return `$${Number(value || 0).toFixed(2)}`;
  };

  return (
    <div
      className="
        w-full
        min-w-0
        rounded-2xl sm:rounded-3xl
        border
        border-slate-200/80
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        shadow-sm
        dark:shadow-none
        overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          px-4 sm:px-6
          py-4 sm:py-5
          border-b
          border-slate-200/80
          dark:border-slate-800
        "
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4 min-w-0">
          <div className="min-w-0">
            <h2
              className="
                text-base sm:text-lg
                font-semibold
                text-slate-900
                dark:text-white
                break-words
              "
            >
              {isArabic ? "مبيعات المنتجات" : "Product Sales"}
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-slate-500
                dark:text-slate-400
                break-words
              "
            >
              {isArabic
                ? "سجل عمليات بيع منتجات هذا العميل."
                : "Sales records for this customer's products."}
            </p>
          </div>

          {/* Sales Count */}
          <span
            className="
              shrink-0
              min-w-8
              h-8
              px-2.5
              rounded-xl
              inline-flex
              items-center
              justify-center
              bg-emerald-50
              dark:bg-emerald-500/10
              text-emerald-600
              dark:text-emerald-400
              text-xs
              font-semibold
            "
          >
            {productSales.length}
          </span>
        </div>
      </div>

      {/* Empty State */}
      {productSales.length === 0 ? (
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            min-h-[240px] sm:min-h-[280px]
            px-4 sm:px-6
            py-8 sm:py-10
            text-center
          "
        >
          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-emerald-50
              dark:bg-emerald-500/10
              flex
              items-center
              justify-center
              text-emerald-600
              dark:text-emerald-400
            "
          >
            <ShoppingBag size={24} />
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-slate-900
              dark:text-white
            "
          >
            {isArabic ? "لا توجد مبيعات" : "No sales yet"}
          </h3>

          <p
            className="
              max-w-md
              mt-2
              text-sm
              leading-6
              text-slate-500
              dark:text-slate-400
            "
          >
            {isArabic
              ? "لم يتم تسجيل أي مبيعات لمنتجات هذا العميل حتى الآن."
              : "No product sales have been recorded for this customer yet."}
          </p>
        </div>
      ) : (
        <div
          className="
            divide-y
            divide-slate-200/80
            dark:divide-slate-800
          "
        >
          {[...productSales]
            .sort(
              (a, b) =>
                new Date(b.soldAt || 0) -
                new Date(a.soldAt || 0)
            )
            .map((sale) => (
              <div
                key={sale.id}
                className="
                  p-4 sm:p-6
                  min-w-0
                  transition-colors
                  hover:bg-slate-50/70
                  dark:hover:bg-slate-800/30
                "
              >
                <div
                  className="
                    flex
                    flex-col
                    gap-4 sm:gap-5
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                    min-w-0
                  "
                >
                  {/* Sale Info */}
                  <div
                    className="
                      flex
                      items-start
                      gap-3 sm:gap-4
                      min-w-0
                    "
                  >
                    {/* Product Icon */}
                    <div
                      className="
                        w-10 h-10 sm:w-12 sm:h-12
                        shrink-0
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        bg-emerald-50
                        dark:bg-emerald-500/10
                        text-emerald-600
                        dark:text-emerald-400
                      "
                    >
                      <Package size={20} />
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 flex-1">
                      <h3
                        className="
                          font-semibold
                          text-slate-900
                          dark:text-white
                          break-words
                        "
                      >
                        {sale.productName || "-"}
                      </h3>

                      <div
                        className="
                          mt-2.5
                          flex
                          flex-wrap
                          items-center
                          gap-x-3 sm:gap-x-4
                          gap-y-2
                          text-xs
                          text-slate-500
                          dark:text-slate-400
                        "
                      >
                        {/* Date */}
                        <span
                          className="
                            inline-flex
                            items-center
                            gap-1.5
                            min-w-0
                          "
                        >
                          <CalendarDays
                            size={14}
                            className="shrink-0 text-slate-400 dark:text-slate-500"
                          />

                          {formatDate(sale.soldAt)}
                        </span>

                        {/* Quantity */}
                        <span
                          className="
                            inline-flex
                            items-center
                            rounded-lg
                            bg-slate-100
                            dark:bg-slate-800
                            px-2
                            py-1
                          "
                        >
                          {isArabic
                            ? `الكمية: ${sale.quantity || 0}`
                            : `Qty: ${sale.quantity || 0}`}
                        </span>

                        {/* Unit Price */}
                        <span
                          className="
                            inline-flex
                            items-center
                            rounded-lg
                            bg-slate-100
                            dark:bg-slate-800
                            px-2
                            py-1
                          "
                        >
                          {isArabic
                            ? `سعر الوحدة: ${formatPrice(
                                sale.unitPrice
                              )}`
                            : `Unit: ${formatPrice(
                                sale.unitPrice
                              )}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Total */}
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                      lg:justify-end
                      shrink-0
                      w-full
                      lg:w-auto
                      pt-3
                      lg:pt-0
                      border-t
                      border-slate-100
                      dark:border-slate-800
                      lg:border-0
                    "
                  >
                    <div
                      className={
                        isArabic ? "text-right" : "text-left"
                      }
                    >
                      <p
                        className="
                          text-xs
                          text-slate-400
                          dark:text-slate-500
                        "
                      >
                        {isArabic ? "الإجمالي" : "Total"}
                      </p>

                      <p
                        className="
                          mt-1
                          text-lg
                          font-bold
                          text-slate-900
                          dark:text-white
                          break-words
                        "
                      >
                        {formatPrice(sale.total)}
                      </p>
                    </div>

                    <div
                      className="
                        w-9 h-9 sm:w-10 sm:h-10
                        shrink-0
                        rounded-xl
                        bg-emerald-50
                        dark:bg-emerald-500/10
                        text-emerald-600
                        dark:text-emerald-400
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <DollarSign size={18} />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {sale.notes && (
                  <div
                    className="
                      mt-4 sm:mt-5
                      min-w-0
                      rounded-2xl
                      border
                      border-slate-200/70
                      dark:border-slate-700/60
                      bg-slate-50
                      dark:bg-slate-800/40
                      px-3 sm:px-4
                      py-3 sm:py-3.5
                    "
                  >
                    <p
                      className="
                        mb-1
                        text-xs
                        font-medium
                        text-slate-400
                        dark:text-slate-500
                      "
                    >
                      {isArabic ? "ملاحظات" : "Notes"}
                    </p>

                    <p
                      className="
                        text-sm
                        leading-6
                        text-slate-600
                        dark:text-slate-300
                        whitespace-pre-wrap
                        break-words
                      "
                    >
                      {sale.notes}
                    </p>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}