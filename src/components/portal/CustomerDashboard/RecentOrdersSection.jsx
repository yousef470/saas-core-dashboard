import { ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";

import {
  EmptyState,
  SectionHeading,
  StatusBadge,
} from "./DashboardUI";

export default function RecentOrdersSection({ orders, isArabic }) {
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
        eyebrow={isArabic ? "المعاملات" : "Transactions"}
        title={isArabic ? "آخر الطلبات" : "Recent Orders"}
        to="/portal/orders"
        linkText={isArabic ? "عرض الكل" : "View All"}
        ArrowIcon={ArrowIcon}
      />

      {orders.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag size={28} />}
          message={
            isArabic
              ? "لا توجد طلبات حتى الآن."
              : "You don't have any orders yet."
          }
        />
      ) : (
        <div className="space-y-2">
          {orders.slice(0, 5).map((order) => (
            <div
              key={order.id}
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
                  {order.orderId || order.id}
                </p>

                <p className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">
                  {order.plan || (isArabic ? "طلب" : "Order")}
                </p>
              </div>

              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-4">
                <span className="font-semibold text-slate-900 dark:text-white">
                  ${order.total || "0.00"}
                </span>

                <StatusBadge
                  status={order.status}
                  isArabic={isArabic}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}