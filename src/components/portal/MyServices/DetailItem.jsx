export default function DetailItem({ icon, label, value }) {
  return (
    <div className="min-w-0 rounded-2xl bg-slate-50 p-3 sm:p-4 dark:bg-slate-800/60">
      <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <span className="shrink-0">{icon}</span>

        <span className="min-w-0 break-words">{label}</span>
      </div>

      <p className="mt-2 break-words text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}