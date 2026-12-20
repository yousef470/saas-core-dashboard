import {
  Package
} from "lucide-react";

export const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

export const inputClasses =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400";

export const primaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-600";

export const secondaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700";

export const mutedTextClasses =
  "text-slate-500 dark:text-slate-400";

export const headingClasses =
  "text-slate-900 dark:text-white";

export function ProductInput({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  min,
  placeholder,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <input
        type={type}
        value={value}
        min={min}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClasses}
      />
    </div>
  );
}

export function ProductStatusBadge({ status, isArabic }) {
  const isActive = status === "Active";

  return (
    <span
      className={`inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
        isActive
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400"
          : "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-red-500"
        }`}
      />

      {isActive
        ? isArabic
          ? "نشط"
          : "Active"
        : isArabic
          ? "نفد المخزون"
          : "Out of Stock"}
    </span>
  );
}

export function ProductStat({ icon: Icon, label, value }) {
  return (
    <div
      className={`${cardClasses} flex min-w-0 items-center gap-3 px-4 py-4`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className={`text-xs ${mutedTextClasses}`}>
          {label}
        </p>

        <p className={`mt-1 text-lg font-bold ${headingClasses}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

export function SalesOverviewCard({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-slate-800/60 sm:px-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className={`text-xs ${mutedTextClasses}`}>
          {label}
        </p>

        <p className={`mt-1 break-words text-xl font-bold ${headingClasses}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

export function ProductEmptyIcon({ isSearching }) {
  return (
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
      {isSearching ? <Package size={25} /> : <Package size={25} />}
    </div>
  );
}