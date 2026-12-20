import { RotateCcw, Plus } from "lucide-react";

export default function PricingHeader({ t, onRestore, onOpenAddModal }) {
  return (
    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="break-words text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {t.plans.title}
        </h1>

        <p className="mt-2 break-words text-sm leading-6 text-slate-400 sm:text-base">
          {t.plans.subtitle}
        </p>
      </div>

      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
        <button
          onClick={onRestore}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white sm:w-auto"
        >
          <RotateCcw size={16} className="shrink-0" />
          <span>{t.plans.reset || "Reset"}</span>
        </button>

        <button
          onClick={onOpenAddModal}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 sm:w-auto"
        >
          <Plus size={18} className="shrink-0" />
          <span>{t.plans.addPlan}</span>
        </button>
      </div>
    </div>
  );
}