import { Link } from "react-router-dom";

import {
  Receipt,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

const primaryButtonClasses =
  "inline-flex min-w-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 sm:px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-600";

const secondaryButtonClasses =
  "inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 sm:px-5 py-3 text-sm font-semibold text-indigo-700 transition-all hover:bg-indigo-100 active:scale-[0.98] dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20";

export default function SubscriptionActions({ isArabic }) {
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section className={`${cardClasses} min-w-0 overflow-hidden rounded-3xl`}>
      <div className="p-5 sm:p-7">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Sparkles size={19} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="break-words font-semibold text-slate-900 dark:text-white">
              {isArabic
                ? "إدارة اشتراكك"
                : "Manage Your Subscription"}
            </h2>

            <p className={`mt-1 break-words text-sm leading-6 ${mutedTextClasses}`}>
              {isArabic
                ? "راجع المدفوعات والفواتير أو استكشف الخطط المتاحة."
                : "Review your billing history or explore the available plans."}
            </p>
          </div>
        </div>

        {/* ACTION BUTTONS */}

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            to="/portal/billing"
            className={`${primaryButtonClasses} group`}
          >
            <Receipt size={17} className="shrink-0" />

            <span className="break-words">
              {isArabic ? "الفواتير والمدفوعات" : "Billing & Payments"}
            </span>

            <ArrowIcon
              size={16}
              className="shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <Link to="/" className={secondaryButtonClasses}>
            <Sparkles size={17} className="shrink-0" />

            <span className="break-words">
              {isArabic ? "استكشاف الخطط" : "Explore Plans"}
            </span>

            <ArrowIcon
              size={16}
              className="shrink-0 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}