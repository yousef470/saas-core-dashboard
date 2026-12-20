import {
  ShoppingCart,
  CheckCircle,
  Clock3,
  XCircle,
} from "lucide-react";

function OrdersStats({ orders, t }) {
  const stats = [
    {
      label: t.ordersPage.stats.totalOrders,
      val: orders.length,
      icon: ShoppingCart,
      color:
        "text-slate-600 dark:text-slate-300 bg-slate-200/40 dark:bg-slate-700/30",
    },
    {
      label: t.ordersPage.stats.completed,
      val: orders.filter((o) => o.status === "Completed").length,
      icon: CheckCircle,
      color: "text-emerald-500 bg-emerald-500/10",
    },
    {
      label: t.ordersPage.stats.pending,
      val: orders.filter((o) => o.status === "Pending").length,
      icon: Clock3,
      color: "text-amber-500 bg-amber-500/10",
    },
    {
      label: t.ordersPage.stats.cancelled,
      val: orders.filter((o) => o.status === "Cancelled").length,
      icon: XCircle,
      color: "text-rose-500 bg-rose-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 min-w-0">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/60 dark:border-white/5 bg-white dark:bg-slate-900/40 backdrop-blur-xl p-3 sm:p-5 lg:p-6 hover:shadow-xl dark:hover:bg-slate-900/80 transition-all duration-300 min-w-0"
        >
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <h3 className="text-[10px] sm:text-xs lg:text-sm font-medium text-slate-400 dark:text-slate-500 tracking-wide uppercase leading-relaxed break-words">
                {stat.label}
              </h3>

              <p className="text-2xl sm:text-3xl font-black tracking-normal mt-1">
                {stat.val}
              </p>
            </div>

            <div
              className={`w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-inner ${stat.color}`}
            >
              <stat.icon
                size={18}
                className="sm:w-[22px] sm:h-[22px]"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersStats;