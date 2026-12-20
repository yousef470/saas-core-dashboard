export default function CRMPagination({
  t,
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="w-full min-w-0 flex flex-wrap justify-center items-center gap-2 mt-6 sm:mt-8">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="px-3 sm:px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap"
      >
        {t.previous}
      </button>

      <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            type="button"
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            aria-label={`Page ${i + 1}`}
            aria-current={currentPage === i + 1 ? "page" : undefined}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-sm transition-all ${
              currentPage === i + 1
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="px-3 sm:px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap"
      >
        {t.next}
      </button>
    </div>
  );
}