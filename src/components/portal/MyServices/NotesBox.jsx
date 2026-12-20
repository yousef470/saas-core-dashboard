export default function NotesBox({ notes, isArabic }) {
  if (!notes) return null;

  return (
    <div
      className="
        min-w-0 overflow-hidden
        rounded-2xl
        border border-slate-200
        bg-slate-50
        p-4
        dark:border-slate-800
        dark:bg-slate-800/40
      "
    >
      <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        {isArabic ? "ملاحظات" : "Notes"}
      </p>

      <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700 dark:text-slate-300">
        {notes}
      </p>
    </div>
  );
}