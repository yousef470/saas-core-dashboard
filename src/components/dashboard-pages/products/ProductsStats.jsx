import {
  Package,
  CheckCircle,
  AlertCircle,
  DollarSign,
} from "lucide-react";

export default function ProductsStats({ products, revenue, t }) {
  const stats = [
    {
      label: t.productsPage.stats.totalProducts,
      value: products.length,
      icon: Package,
      iconStyle:
        "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300",
    },
    {
      label: t.productsPage.stats.activeProducts,
      value: products.filter((p) => p.status === "Active").length,
      icon: CheckCircle,
      iconStyle: "bg-emerald-500/10 text-emerald-500",
    },
    {
      label: t.productsPage.stats.outOfStock,
      value: products.filter((p) => p.status === "Out of Stock").length,
      icon: AlertCircle,
      iconStyle: "bg-red-500/10 text-red-500",
    },
    {
      label: t.productsPage.stats.inventoryValue,
      value: `$${revenue.toLocaleString()}`,
      icon: DollarSign,
      iconStyle: "bg-amber-500/10 text-amber-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={index}
            className="min-w-0 p-3 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wide sm:tracking-wider text-slate-400 font-semibold leading-relaxed">
                  {stat.label}
                </p>

                <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white break-words">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl flex items-center justify-center ${stat.iconStyle}`}
              >
                <Icon size={18} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}