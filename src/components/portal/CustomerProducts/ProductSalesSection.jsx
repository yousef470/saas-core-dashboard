import {
  ShoppingBag,
  DollarSign,
  Package,
  CalendarDays,
} from "lucide-react";

import {
  cardClasses,
  mutedTextClasses,
  SalesOverviewCard,
} from "./ProductUI";

export default function ProductSalesSection({
  sales,
  totalSales,
  isArabic,
  formatSaleDate,
}) {
  const sortedSales = [...sales].sort(
    (a, b) =>
      new Date(b.soldAt || 0) - new Date(a.soldAt || 0),
  );

  return (
    <section className="min-w-0 space-y-5">
      {/* SALES HEADER */}

      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          {isArabic ? "مبيعات المنتجات" : "Product Sales"}
        </h2>

        <p className={`mt-1 text-sm ${mutedTextClasses}`}>
          {isArabic
            ? "متابعة عمليات البيع الخاصة بمنتجاتك."
            : "Track sales recorded for your products."}
        </p>
      </div>

      {/* SALES OVERVIEW */}

      <div className={`${cardClasses} min-w-0 p-4 sm:p-5`}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <SalesOverviewCard
            icon={ShoppingBag}
            label={isArabic ? "إجمالي عمليات البيع" : "Total Sales"}
            value={sales.length}
          />

          <SalesOverviewCard
            icon={DollarSign}
            label={isArabic ? "إجمالي الإيرادات" : "Sales Revenue"}
            value={`$${totalSales.toFixed(2)}`}
          />
        </div>
      </div>

      {/* SALES LIST */}

      <div className={`${cardClasses} min-w-0 overflow-hidden`}>
        {sales.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <ShoppingBag size={24} />
            </div>

            <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
              {isArabic ? "لا توجد مبيعات حتى الآن" : "No sales yet"}
            </h3>

            <p className={`mx-auto mt-2 max-w-md break-words text-sm ${mutedTextClasses}`}>
              {isArabic
                ? "عندما يتم تسجيل مبيعات لمنتجاتك ستظهر هنا."
                : "When sales are recorded for your products, they will appear here."}
            </p>
          </div>
        ) : (
          <>
            {/* DESKTOP HEADER */}

            <div className="hidden border-b border-slate-200 px-5 py-3 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:grid sm:grid-cols-[minmax(0,1fr)_100px_130px_120px] sm:gap-4">
              <span>{isArabic ? "المنتج" : "Product"}</span>

              <span>{isArabic ? "الكمية" : "Quantity"}</span>

              <span>{isArabic ? "التاريخ" : "Date"}</span>

              <span className={isArabic ? "text-left" : "text-right"}>
                {isArabic ? "الإجمالي" : "Total"}
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {sortedSales.map((sale) => (
                <div
                  key={sale.id}
                  className="min-w-0 px-4 py-5 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30 sm:px-5"
                >
                  {/* MOBILE SALES ITEM */}

                  <div className="sm:hidden">
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                          <Package size={17} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-sm font-semibold text-slate-900 dark:text-white">
                            {sale.productName || "-"}
                          </h3>

                          <p className={`mt-1 text-xs ${mutedTextClasses}`}>
                            {isArabic
                              ? `الكمية: ${sale.quantity || 0}`
                              : `Qty: ${sale.quantity || 0}`}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 text-sm font-bold text-slate-900 dark:text-white">
                        ${Number(sale.total || 0).toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className={`inline-flex items-center gap-1.5 ${mutedTextClasses}`}>
                        <CalendarDays size={13} />

                        {formatSaleDate(sale.soldAt)}
                      </span>

                      <span className={mutedTextClasses}>
                        {isArabic
                          ? `سعر الوحدة: $${Number(
                              sale.unitPrice || 0,
                            ).toFixed(2)}`
                          : `Unit: $${Number(
                              sale.unitPrice || 0,
                            ).toFixed(2)}`}
                      </span>
                    </div>

                    {sale.notes && (
                      <div className="mt-4 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
                        <p className={`break-words whitespace-pre-wrap text-xs ${mutedTextClasses}`}>
                          {sale.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* DESKTOP SALES ITEM */}

                  <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_100px_130px_120px] sm:items-center sm:gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                        <Package size={17} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-semibold text-slate-900 dark:text-white">
                          {sale.productName || "-"}
                        </h3>

                        <p className={`mt-1 text-xs ${mutedTextClasses}`}>
                          {isArabic
                            ? `سعر الوحدة: $${Number(
                                sale.unitPrice || 0,
                              ).toFixed(2)}`
                            : `Unit: $${Number(
                                sale.unitPrice || 0,
                              ).toFixed(2)}`}
                        </p>
                      </div>
                    </div>

                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {sale.quantity || 0}
                    </span>

                    <span className={`text-xs ${mutedTextClasses}`}>
                      {formatSaleDate(sale.soldAt)}
                    </span>

                    <div className={isArabic ? "text-left" : "text-right"}>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        ${Number(sale.total || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {sale.notes && (
                    <div className="mt-4 hidden min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60 sm:block">
                      <p className={`break-words whitespace-pre-wrap text-xs ${mutedTextClasses}`}>
                        {sale.notes}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}