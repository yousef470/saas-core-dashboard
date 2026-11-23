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
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="px-4 py-2 rounded-xl border disabled:opacity-40"
      >
        {t.previous}
      </button>

      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrentPage(i + 1)}
          className={`w-10 h-10 rounded-xl transition-all ${
            currentPage === i + 1
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 dark:bg-slate-800"
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="px-4 py-2 rounded-xl border disabled:opacity-40"
      >
        {t.next}
      </button>
    </div>
  );
}