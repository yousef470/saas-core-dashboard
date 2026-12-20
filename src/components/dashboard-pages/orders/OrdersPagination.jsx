import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function OrdersPagination({
  t,
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 sm:mt-8 border-t border-slate-200/60 dark:border-white/5 pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 min-w-0">
      <p className="text-xs font-semibold text-slate-400 text-center sm:text-start">
        {t.ordersPage.pagination.showing} {currentPage}{" "}
        {t.ordersPage.pagination.of} {totalPages}
      </p>

      <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-full">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="w-9 h-9 shrink-0 flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-500 hover:border-indigo-500 disabled:opacity-40 transition-all"
        >
          <ChevronLeft size={16} />
        </button>

        {Array.from(
          { length: totalPages },
          (_, i) => i + 1,
        ).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-9 h-9 shrink-0 rounded-xl text-xs font-bold transition-all ${
              currentPage === page
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 hover:border-indigo-500"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="w-9 h-9 shrink-0 flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-500 hover:border-indigo-500 disabled:opacity-40 transition-all"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default OrdersPagination;