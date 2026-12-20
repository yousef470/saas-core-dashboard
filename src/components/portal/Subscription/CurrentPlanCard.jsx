import {
  CreditCard,
  CheckCircle2,
} from "lucide-react";

const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

export default function CurrentPlanCard({
  isArabic,
  planName,
  planPrice,
  hasRealSubscription,
}) {
  return (
    <section
      className={`${cardClasses} relative min-w-0 overflow-hidden rounded-3xl`}
    >
      {/* TOP ACCENT */}

      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600" />

      <div className="p-5 sm:p-8">
        <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* PLAN INFO */}

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <CreditCard size={25} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${mutedTextClasses}`}
                >
                  {isArabic ? "الخطة الحالية" : "Current Plan"}
                </p>

                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <CheckCircle2 size={12} />

                  {isArabic ? "نشط" : "Active"}
                </span>
              </div>

              <h2 className="mt-1 break-words text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {planName}
              </h2>
            </div>
          </div>

          {/* PRICE */}

          <div
            className={
              isArabic
                ? "text-right lg:text-left"
                : "text-left lg:text-right"
            }
          >
            <p className={`text-xs ${mutedTextClasses}`}>
              {isArabic ? "السعر المدفوع" : "Paid Amount"}
            </p>

            <div className="mt-1 flex items-baseline gap-1">
              <span className="break-words text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                ${Number(planPrice || 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* SUBSCRIPTION STATUS */}

        <div className="mt-7 flex min-w-0 flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2.5">
            <CheckCircle2
              size={18}
              className="shrink-0 text-emerald-600 dark:text-emerald-400"
            />

            <span className="break-words text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              {isArabic
                ? "اشتراكك نشط"
                : "Your subscription is active"}
            </span>
          </div>

          <span className="break-words text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {hasRealSubscription
              ? isArabic
                ? "تم الدفع بنجاح"
                : "Payment completed"
              : isArabic
                ? "اشتراك مُدار من الإدارة"
                : "Admin-managed subscription"}
          </span>
        </div>
      </div>
    </section>
  );
}