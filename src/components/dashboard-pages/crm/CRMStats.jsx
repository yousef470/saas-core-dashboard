import {
  FiUsers,
  FiDollarSign,
  FiActivity,
  FiBriefcase,
} from "react-icons/fi";

export default function CRMStats({
  t,
  totalCustomers,
  activeCustomers,
  enterpriseCustomers,
  totalRevenue,
}) {
  return (
    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
      {/* Total Customers */}
      <div className="h-full min-w-0 p-4 sm:p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-xs uppercase tracking-wider text-slate-500">
            {t.crmPage.totalCustomers}
          </p>

          <div className="shrink-0 p-2 rounded-xl bg-slate-200/40 dark:bg-slate-700/30">
            <FiUsers className="slate text-lg" />
          </div>
        </div>

        <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white break-words">
          {totalCustomers}
        </h3>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-4 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="text-emerald-500 font-medium">+12%</span>
          <span className="text-slate-500 text-right">
            {t.crmPage.thisMonth}
          </span>
        </div>
      </div>

      {/* Active Customers */}
      <div className="h-full min-w-0 p-4 sm:p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-xs uppercase tracking-wider text-slate-500">
            {t.crmPage.activeCustomers}
          </p>

          <div className="shrink-0 p-2 rounded-xl bg-emerald-500/10">
            <FiActivity className="text-emerald-500 text-lg" />
          </div>
        </div>

        <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white break-words">
          {activeCustomers}
        </h3>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-4 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="text-emerald-500 font-medium">
            {t.crmPage.active}
          </span>

          <span className="text-slate-500 text-right">
            {t.crmPage.customers}
          </span>
        </div>
      </div>

      {/* Enterprise */}
      <div className="h-full min-w-0 p-4 sm:p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-xs uppercase tracking-wider text-slate-500">
            {t.crmPage.enterprise}
          </p>

          <div className="shrink-0 p-2 rounded-xl bg-purple-500/10">
            <FiBriefcase className="text-purple-500 text-lg" />
          </div>
        </div>

        <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white break-words">
          {enterpriseCustomers}
        </h3>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-4 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="text-purple-500 font-medium">
            {t.crmPage.premium}
          </span>

          <span className="text-slate-500 text-right">
            {t.crmPage.accounts}
          </span>
        </div>
      </div>

      {/* Revenue */}
      <div className="h-full min-w-0 p-4 sm:p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-xs uppercase tracking-wider text-slate-500">
            {t.crmPage.revenue}
          </p>

          <div className="shrink-0 p-2 rounded-xl bg-amber-500/10">
            <FiDollarSign className="text-amber-500 text-lg" />
          </div>
        </div>

        <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white break-words">
          ${totalRevenue}
        </h3>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-4 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="text-emerald-500 font-medium">+8.5%</span>
          <span className="text-slate-500 text-right">
            {t.crmPage.growth}
          </span>
        </div>
      </div>
    </div>
  );
}