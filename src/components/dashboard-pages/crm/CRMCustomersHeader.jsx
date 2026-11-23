export default function CRMCustomersHeader({
  t,
  filteredCustomers,
  exportCSV,
  onAddCustomer,
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.crmPage.customers}
        </h3>

        <p className="text-sm text-slate-500">
          {filteredCustomers.length} {t.crmPage.customersFound}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={exportCSV}
          className="h-11 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
        >
          {t.crmPage.exportCSV}
        </button>

        <button
          onClick={onAddCustomer}
          className="h-11 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium text-sm shadow-xl shadow-indigo-600/20 hover:opacity-95 transition-all flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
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