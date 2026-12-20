const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

export default function DetailCard({ icon, label, value }) {
  return (
    <div
      className={`
        ${cardClasses}
        min-w-0 overflow-hidden
        p-4 sm:p-5
        transition-colors
      `}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className={`text-xs ${mutedTextClasses}`}>
            {label}
          </p>

          <p className="mt-1 break-words text-sm font-semibold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}