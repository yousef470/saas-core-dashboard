import { DollarSign, Crown, ShieldCheck } from "lucide-react";

export default function PricingStats({ t, plansCount, maxPrice }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none">
        <div className="mb-4 flex items-center gap-3">
          <DollarSign className="text-emerald-400" />
          <span className="text-slate-500 dark:text-slate-400">
            {t.plans.totalPlans}
          </span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {plansCount}
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none">
        <div className="mb-4 flex items-center gap-3">
          <Crown className="text-yellow-400" />
          <span className="text-slate-500 dark:text-slate-400">
            {t.plans.highestPlan}
          </span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          ${maxPrice}
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-[#111827] dark:shadow-none">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="text-indigo-400" />
          <span className="text-slate-500 dark:text-slate-400">
            {t.plans.status}
          </span>
        </div>
        <h2 className="font-semibold text-emerald-400">
          {t.plans.active}
        </h2>
      </div>
    </div>
  );
}