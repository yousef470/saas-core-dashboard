import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomerWorkspaceHeader({
  customer,
  lang,
  planName,
}) {
  const initials =
    customer.name?.trim().slice(0, 2).toUpperCase() || "?";

  return (
    <>
      <Link
        to="/dashboard/crm"
        className="
          inline-flex
          items-center
          gap-2
          text-sm
          font-medium
          text-slate-500
          hover:text-indigo-600
          dark:hover:text-indigo-400
          transition
        "
      >
        {lang === "ar" ? (
          <>
            <ArrowRight size={17} />
            العودة إلى العملاء
          </>
        ) : (
          <>
            <ArrowLeft size={17} />
            Back to Customers
          </>
        )}
      </Link>

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          dark:border-slate-800
          bg-white
          dark:bg-slate-900
          p-5
          sm:p-6
          shadow-sm
        "
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div
              className="
                w-16
                h-16
                rounded-2xl
                bg-indigo-500/10
                text-indigo-600
                dark:text-indigo-400
                flex
                items-center
                justify-center
                shrink-0
                text-xl
                font-bold
              "
            >
              {initials}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white truncate">
                  {customer.name}
                </h1>

                <span
                  className={`
                    px-2.5
                    py-1
                    rounded-full
                    text-xs
                    font-medium
                    ${
                      customer.status === "active"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : customer.status === "pending"
                          ? "bg-yellow-500/10 text-yellow-500"
                          : "bg-red-500/10 text-red-500"
                    }
                  `}
                >
                  {customer.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {customer.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                {lang === "ar" ? "الخطة" : "Plan"}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                {planName}
              </p>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                {lang === "ar" ? "الإيرادات" : "Revenue"}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">
                ${Number(customer.revenue || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}