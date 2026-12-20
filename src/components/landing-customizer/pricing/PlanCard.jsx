import { Trash2, Edit3 } from "lucide-react";

export default function PlanCard({
  plan,
  t,
  normalizeLocalizedValue,
  normalizeFeatures,
  onDelete,
  onEdit,
}) {
  const name = normalizeLocalizedValue(plan.name);
  const description = normalizeLocalizedValue(plan.description);
  const features = normalizeFeatures(plan.features);

  return (
    <div className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50 transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:bg-[#111827] dark:shadow-none sm:rounded-3xl sm:p-6 sm:hover:-translate-y-1">
      <div className="min-w-0">
        {/* Badges */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            {t.plans.active}
          </span>

          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {plan.popular && (
              <span className="max-w-full break-words rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-medium text-amber-500 sm:text-xs">
                {t.plans.mostPopular}
              </span>
            )}

            {plan.premium && (
              <span className="max-w-full break-words rounded-full bg-purple-500/10 px-2.5 py-1 text-[10px] font-medium text-purple-500 sm:text-xs">
                {t.plans.PremiumPlan}
              </span>
            )}
          </div>
        </div>

        {/* Plan Name */}
        <h3 className="break-words text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
          {name.en || name.ar || t.plans.untitled}
        </h3>

        {name.ar && name.en && (
          <p
            className="mt-1 break-words text-xs text-slate-400"
            dir="rtl"
          >
            {name.ar}
          </p>
        )}

        {/* Price */}
        <div className="my-4 flex flex-wrap items-baseline gap-1">
          <span className="break-all text-3xl font-extrabold text-slate-900 dark:text-white">
            ${plan.price}
          </span>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            / mo
          </span>
        </div>

        {/* Description */}
        <p className="line-clamp-2 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
          {description.en || description.ar || "No description provided."}
        </p>

        {/* Features Count */}
        <div className="mt-4 border-t border-slate-100 pt-3 dark:border-white/5">
          <p className="break-words text-xs font-medium text-slate-400">
            {features.length} {t.plans.features}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 dark:border-white/10 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <button
          onClick={() => onDelete(plan.id)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-600 transition hover:bg-red-500 hover:text-white dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 sm:w-auto"
        >
          <Trash2 size={14} className="shrink-0" />
          <span>{t.plans.deletePlan || "Delete"}</span>
        </button>

        <button
          onClick={() => onEdit(plan)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white sm:w-auto"
        >
          <Edit3 size={14} className="shrink-0" />
          <span className="break-words">
            {t.plans.editDetails ||
              (t.plans.edit ? `${t.plans.edit}` : "Edit / Details")}
          </span>
        </button>
      </div>
    </div>
  );
}