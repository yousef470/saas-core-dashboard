import { FiSearch } from "react-icons/fi";

export default function CRMFilters({
  t,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  planFilter,
  setPlanFilter,
  pricingPlans,
  getPlanName,
  setCurrentPage,
}) {
  return (
    <div className="w-full min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
        {/* Search */}
        <div className="relative w-full lg:max-w-md min-w-0">
          <input
            type="text"
            placeholder={t.crmPage.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-11 sm:h-12 pl-11 pr-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
          />

          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>

        {/* Filters */}
        <div className="w-full lg:w-auto min-w-0 flex flex-wrap gap-2 justify-start lg:justify-end">
          {["all", "active", "pending", "canceled"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`flex-1 sm:flex-none px-3 sm:px-4 h-10 sm:h-11 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                statusFilter === status
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {status === "all"
                ? t.crmPage.all
                : status === "active"
                  ? t.crmPage.active
                  : status === "pending"
                    ? t.crmPage.pending
                    : t.crmPage.canceled}
            </button>
          ))}

          <select
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full sm:w-auto min-w-0 h-10 sm:h-11 px-3 sm:px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200"
          >
            <option value="all">{t.crmPage.allPlans}</option>

            {pricingPlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {getPlanName(plan.id)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}