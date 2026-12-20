import { CalendarDays } from "lucide-react";

export default function DateItem({ date, label, isArabic }) {
  if (!date) {
    return null;
  }

  const parsedDate = new Date(date);

  const formattedDate = Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

  return (
    <div className="min-w-0 rounded-2xl bg-slate-50 p-3 sm:p-4 dark:bg-slate-800/60">
      <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <CalendarDays size={17} className="shrink-0" />

        <span className="break-words">{label}</span>
      </div>

      <p className="mt-2 break-words text-sm font-semibold text-slate-900 dark:text-white">
        {formattedDate}
      </p>
    </div>
  );
}