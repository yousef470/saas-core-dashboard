import { Link } from "react-router-dom";

import {
  CreditCard,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

const primaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-600";

export default function EmptySubscription({ isArabic }) {
  return (
    <div
      className={`
        ${cardClasses}
        min-w-0 overflow-hidden
        rounded-3xl
        px-5 py-12
        text-center
        sm:px-10 sm:py-16
      `}
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
        <CreditCard size={28} />
      </div>

      <h2 className="mt-5 break-words text-xl font-bold text-slate-900 dark:text-white">
        {isArabic
          ? "لا يوجد اشتراك حالي"
          : "No Active Subscription"}
      </h2>

      <p className={`mx-auto mt-2 max-w-md break-words text-sm leading-6 ${mutedTextClasses}`}>
        {isArabic
          ? "ليس لديك اشتراك مدفوع حاليًا. يمكنك استكشاف الخطط المتاحة واختيار الخطة المناسبة لك."
          : "You don't have an active paid subscription yet. Explore the available plans and choose the one that fits your needs."}
      </p>

      <Link to="/" className={`${primaryButtonClasses} mt-6`}>
        {isArabic ? "استكشاف الخطط" : "Explore Plans"}

        {isArabic ? (
          <ArrowLeft size={17} />
        ) : (
          <ArrowRight size={17} />
        )}
      </Link>
    </div>
  );
}