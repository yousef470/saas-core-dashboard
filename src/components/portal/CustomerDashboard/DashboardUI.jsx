import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function StatCard({ title, value, icon, to }) {
  const content = (
    <div
      className="
        min-w-0 overflow-hidden
        rounded-[22px]
        bg-[var(--bg-card)]
        p-4 sm:p-5
        shadow-sm
        transition
        hover:-translate-y-0.5
      "
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-words text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <p className="mt-2 break-words text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
        </div>

        <div
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-xl
            bg-indigo-500/10
            text-indigo-600
            dark:text-indigo-400
          "
        >
          {icon}
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block min-w-0">
        {content}
      </Link>
    );
  }

  return content;
}

export function QuickAction({ to, icon, title }) {
  return (
    <Link
      to={to}
      className="
        group
        flex min-w-0 items-center gap-3
        rounded-2xl
        bg-[var(--bg-card)]
        p-4
        shadow-sm
        transition
        hover:-translate-y-0.5
      "
    >
      <div
        className="
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-xl
          bg-indigo-500/10
          text-indigo-600
          transition
          group-hover:bg-indigo-500/15
          dark:text-indigo-400
        "
      >
        {icon}
      </div>

      <span className="min-w-0 flex-1 break-words text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200">
        {title}
      </span>

      <ArrowUpRight
        size={16}
        className="
          shrink-0
          text-slate-400
          transition
          group-hover:text-indigo-500
        "
      />
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, to, linkText, ArrowIcon }) {
  return (
    <div className="mb-5 flex min-w-0 items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {eyebrow}
        </p>

        <h2 className="mt-1 break-words text-lg font-semibold text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>

      {to && (
        <Link
          to={to}
          className="
            inline-flex shrink-0 items-center gap-1.5
            text-xs sm:text-sm font-semibold
            text-indigo-600
            transition
            hover:text-indigo-700
            dark:text-indigo-400
          "
        >
          {linkText}
          <ArrowIcon size={15} />
        </Link>
      )}
    </div>
  );
}

export function EmptyState({ icon, message }) {
  return (
    <div
      className="
        rounded-2xl
        bg-[var(--bg-main)]
        px-4 sm:px-5 py-8
        text-center
      "
    >
      <div className="mb-3 flex justify-center text-slate-400">
        {icon}
      </div>

      <p className="break-words text-sm text-slate-500 dark:text-slate-400">
        {message}
      </p>
    </div>
  );
}

export function StatusBadge({ status, isArabic, type = "order" }) {
  const normalized = String(status || "").toLowerCase();

  let label = status || "-";
  let className = "bg-slate-500/10 text-slate-500 dark:text-slate-400";

  if (normalized === "completed") {
    label = isArabic ? "مكتمل" : "Completed";
    className = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  } else if (normalized === "pending") {
    label = isArabic ? "قيد الانتظار" : "Pending";
    className = "bg-amber-500/10 text-amber-600 dark:text-amber-400";
  } else if (normalized === "cancelled") {
    label = isArabic ? "ملغي" : "Cancelled";
    className = "bg-red-500/10 text-red-600 dark:text-red-400";
  } else if (type === "service" && normalized === "inactive") {
    label = isArabic ? "غير نشطة" : "Inactive";
    className = "bg-slate-500/10 text-slate-500 dark:text-slate-400";
  } else if (type === "service") {
    label = isArabic ? "نشطة" : "Active";
    className = "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400";
  } else if (type === "project") {
    label = status || (isArabic ? "نشط" : "Active");
    className = "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400";
  }

  return (
    <span
      className={`
        inline-flex max-w-full shrink-0
        rounded-full px-2.5 py-1
        text-xs font-medium
        ${className}
      `}
    >
      {label}
    </span>
  );
}