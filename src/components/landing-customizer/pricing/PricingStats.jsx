import { DollarSign, Crown, ShieldCheck } from "lucide-react";

export default function PricingStats({ t, plansCount, maxPrice }) {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {/* Total Plans */}
      <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/40 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none sm:p-6">
        <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
          <DollarSign size={18} className="shrink-0 text-emerald-400 sm:h-5 sm:w-5" />

          <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {t.plans.totalPlans}
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {plansCount}
        </h2>
      </div>

      {/* Highest Plan */}
      <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/40 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none sm:p-6">
        <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
          <Crown size={18} className="shrink-0 text-yellow-400 sm:h-5 sm:w-5" />

          <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {t.plans.highestPlan}
          </span>
        </div>

        <h2 className="break-all text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          ${maxPrice}
        </h2>
      </div>

      {/* Status */}
      <div className="col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/40 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none sm:p-6 lg:col-span-1">
        <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
          <ShieldCheck size={18} className="shrink-0 text-indigo-400 sm:h-5 sm:w-5" />

          <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {t.plans.status}
          </span>
        </div>

        <h2 className="break-words text-xl font-semibold text-emerald-400 sm:text-2xl">
          {t.plans.active}
        </h2>
      </div>
    </div>
  );
}