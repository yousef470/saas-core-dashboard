function CustomerUnreadDivider({ lang }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="h-px flex-1 bg-indigo-200 dark:bg-indigo-900/60" />

      <span className="shrink-0 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 px-2.5 py-1 text-[9px] font-semibold text-indigo-600 dark:text-indigo-400">
        {lang === "ar" ? "رسائل جديدة" : "New messages"}
      </span>

      <div className="h-px flex-1 bg-indigo-200 dark:bg-indigo-900/60" />
    </div>
  );
}

export default CustomerUnreadDivider;