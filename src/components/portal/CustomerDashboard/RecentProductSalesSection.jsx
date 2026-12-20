import { Package, ArrowRight, ArrowLeft } from "lucide-react";

import {
  EmptyState,
  SectionHeading,
} from "./DashboardUI";

export default function RecentProductSalesSection({
  productSales,
  isArabic,
  formatSaleDate,
}) {
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      className="
        min-w-0 overflow-hidden
        rounded-[26px]
        bg-[var(--bg-card)]
        p-4 sm:p-6
        shadow-sm
      "
    >
      <SectionHeading
        eyebrow={isArabic ? "مبيعات المنتجات" : "Product Sales"}
        title={isArabic ? "آخر عمليات البيع" : "Recent Product Sales"}
        to="/portal/products"
        linkText={isArabic ? "عرض الكل" : "View All"}
        ArrowIcon={ArrowIcon}
      />

      {productSales.length === 0 ? (
        <EmptyState
          icon={<Package size={28} />}
          message={
            isArabic
              ? "لا توجد عمليات بيع للمنتجات حتى الآن."
              : "No product sales have been recorded yet."
          }
        />
      ) : (
        <div className="space-y-2">
          {productSales.slice(0, 5).map((sale) => (
            <div
              key={sale.id}
              className="
                flex min-w-0 flex-col gap-3
                rounded-2xl
                bg-[var(--bg-main)]
                p-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <div className="min-w-0">
                <p className="break-words font-semibold text-slate-900 dark:text-white">
                  {sale.productName || (isArabic ? "منتج" : "Product")}
                </p>

                <p className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">
                  {isArabic ? "الكمية" : "Quantity"}: {sale.quantity || 0}
                  <span className="mx-2">•</span>
                  {formatSaleDate(sale.soldAt)}
                </p>
              </div>

              <div className="min-w-0 text-start sm:text-end">
                <p className="font-semibold text-slate-900 dark:text-white">
                  ${Number(sale.total || 0).toFixed(2)}
                </p>

                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {isArabic ? "سعر الوحدة" : "Unit Price"}: $
                  {Number(sale.unitPrice || 0).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}