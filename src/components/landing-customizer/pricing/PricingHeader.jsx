import { RotateCcw, Plus } from "lucide-react";

export default function PricingHeader({ t, onRestore, onOpenAddModal }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {t.plans.title}
        </h1>
        <p className="mt-2 text-slate-400">{t.plans.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onRestore}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <RotateCcw size={16} />
          {t.plans.reset || "Reset"}
        </button>

        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
        >
          <Plus size={18} />
          {t.plans.addPlan}
        </button>
      </div>
    </div>
  );
}