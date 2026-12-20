export default function ProductsPagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="flex items-center justify-center gap-3 mt-5">
      <button
        disabled={currentPage <= 1}
        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
        className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed text-sm shadow-sm"
      >
        ←
      </button>

      <span className="min-w-[75px] text-center text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl shadow-sm text-slate-700 dark:text-slate-200">
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage >= totalPages}
        onClick={() =>
          setCurrentPage((prev) => Math.min(totalPages, prev + 1))
        }
        className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed text-sm shadow-sm"
      >
        →
      </button>
    </div>
  );
}