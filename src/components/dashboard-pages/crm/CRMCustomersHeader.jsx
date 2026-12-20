export default function CRMCustomersHeader({
  t,
  filteredCustomers,
  exportCSV,
  onAddCustomer,
}) {
  return (
    <div className="w-full min-w-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="min-w-0">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {t.crmPage.customers}
        </h3>

        <p className="text-sm text-slate-500 break-words">
          {filteredCustomers.length} {t.crmPage.customersFound}
        </p>
      </div>

      <div className="w-full lg:w-auto flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3">
        <button
          type="button"
          onClick={exportCSV}
          className="w-full min-[420px]:w-auto h-11 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-medium whitespace-nowrap"
        >
          {t.crmPage.exportCSV}
        </button>

        <button
          type="button"
          onClick={onAddCustomer}
          className="w-full min-[420px]:w-auto h-11 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium text-sm shadow-xl shadow-indigo-600/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <svg
            className="w-4 h-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 4v16m8-8H4"
            />
          </svg>

          {t.crmPage.addCustomer}
        </button>
      </div>
    </div>
  );
}