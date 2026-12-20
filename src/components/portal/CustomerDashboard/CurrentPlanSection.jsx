import { Link } from "react-router-dom";
import { CreditCard, ArrowRight, ArrowLeft } from "lucide-react";

export default function CurrentPlanSection({ planName, isArabic }) {
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      className="
        min-w-0 overflow-hidden
        rounded-[26px]
        bg-[var(--bg-card)]
        p-5 sm:p-6
        shadow-sm
      "
    >
      <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="
              flex h-12 w-12 shrink-0 items-center justify-center
              rounded-2xl
              bg-indigo-500/10
              text-indigo-600
              dark:text-indigo-400
            "
          >
            <CreditCard size={22} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isArabic ? "خطتك الحالية" : "Current Plan"}
            </p>

            <h2 className="mt-1 break-words text-lg font-semibold text-slate-900 dark:text-white">
              {planName}
            </h2>
          </div>
        </div>

        <Link
          to="/portal/subscription"
          className="
            inline-flex w-full sm:w-auto
            items-center justify-center gap-2
            rounded-xl
            bg-indigo-500/10
            px-4 py-2.5
            text-sm font-semibold
            text-indigo-600
            transition
            hover:bg-indigo-500/15
            dark:text-indigo-400
          "
        >
          {isArabic ? "عرض الاشتراك" : "View Subscription"}
          <ArrowIcon size={16} />
        </Link>
      </div>
    </section>
  );
}