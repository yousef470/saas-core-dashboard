import { useEffect, useRef, useState } from "react";

import {
  Search,
  Calendar,
  FileDown,
  Plus,
  Trash2,
  ChevronDown,
  Check,
} from "lucide-react";

function OrdersFilters({
  t,
  search,
  handleSearchChange,
  statusFilter,
  handleStatusChangeFilter,
  selectedDate,
  setSelectedDate,
  dateInputRef,
  currentOrders = [],
  selectedOrders = [],
  setSelectedOrders,
  handleExport,
  handleBulkDelete,
  setShowAddModal,
}) {
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const statusMenuRef = useRef(null);

  // Safe translations
  const ordersTranslation = t?.ordersPage || {};
  const filtersTranslation = ordersTranslation.filters || {};
  const statusTranslation = ordersTranslation.status || {};
  const actionsTranslation = ordersTranslation.actions || {};
  const bulkTranslation = ordersTranslation.bulk || {};

  const statusOptions = [
    {
      value: "All",
      label: filtersTranslation.allStatuses || "All Statuses",
    },
    {
      value: "Pending",
      label: statusTranslation.pending || "Pending",
    },
    {
      value: "Completed",
      label: statusTranslation.completed || "Completed",
    },
    {
      value: "Cancelled",
      label: statusTranslation.cancelled || "Cancelled",
    },
  ];

  const selectedStatus =
    statusOptions.find(
      (option) => option.value === statusFilter,
    ) || statusOptions[0];

  // Close status menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        statusMenuRef.current &&
        !statusMenuRef.current.contains(event.target)
      ) {
        setIsStatusOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  // Check whether all visible orders are selected
  const allCurrentSelected =
    currentOrders.length > 0 &&
    currentOrders.every((order) =>
      selectedOrders.includes(order.id),
    );

  // Select or deselect current page orders
  const handleSelectCurrentPage = () => {
    if (!setSelectedOrders || currentOrders.length === 0) return;

    const currentIds = currentOrders.map((order) => order.id);

    if (allCurrentSelected) {
      setSelectedOrders((prev) =>
        prev.filter((id) => !currentIds.includes(id)),
      );
    } else {
      setSelectedOrders((prev) => [
        ...new Set([...prev, ...currentIds]),
      ]);
    }
  };

  const handleStatusSelect = (value) => {
    handleStatusChangeFilter({
      target: {
        value,
      },
    });

    setIsStatusOpen(false);
  };

  return (
    <div className="relative z-20 w-full min-w-0 max-w-full bg-white/50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-white/5 rounded-2xl sm:rounded-3xl p-3 sm:p-5 lg:p-6 space-y-4 backdrop-blur-md">

      {/* Search and Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 w-full min-w-0">

        {/* Search */}
        <div className="relative sm:col-span-2 lg:col-span-6 min-w-0">
          <Search
            size={18}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

          <input
            value={search}
            onChange={handleSearchChange}
            placeholder={
              ordersTranslation.searchplaceholder || "Search orders..."
            }
            className="w-full min-w-0 h-11 sm:h-12 pl-10 sm:pl-11 pr-3 sm:pr-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>

        {/* Custom Status Filter */}
        <div
          ref={statusMenuRef}
          className="relative sm:col-span-1 lg:col-span-3 min-w-0"
        >
          <button
            type="button"
            onClick={() => setIsStatusOpen((prev) => !prev)}
            aria-expanded={isStatusOpen}
            className="w-full h-11 sm:h-12 px-3 sm:px-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2 hover:border-indigo-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            <span className="truncate min-w-0">
              {selectedStatus.label}
            </span>

            <ChevronDown
              size={17}
              className={`shrink-0 text-slate-400 transition-transform ${
                isStatusOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isStatusOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 z-[100] w-full min-w-0 max-h-56 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-xl p-1">
              {statusOptions.map((option) => {
                const isSelected =
                  statusFilter === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      handleStatusSelect(option.value)
                    }
                    className={`w-full min-w-0 flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm text-start transition-colors ${
                      isSelected
                        ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="truncate">
                      {option.label}
                    </span>

                    {isSelected && (
                      <Check
                        size={16}
                        className="shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Date Filter */}
        <div className="relative sm:col-span-1 lg:col-span-3 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();

              if (dateInputRef?.current?.showPicker) {
                dateInputRef.current.showPicker();
              } else {
                dateInputRef?.current?.click();
              }
            }}
            className="w-full min-w-0 px-3 h-11 sm:h-12 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 flex items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-300 hover:border-indigo-500 transition-all"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Calendar
                size={16}
                className="text-slate-400 shrink-0"
              />

              <span className="truncate">
                {selectedDate ||
                  filtersTranslation.filterByDate ||
                  "Filter by date"}
              </span>
            </div>

            {selectedDate && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDate("");
                }}
                className="text-xs text-rose-500 font-bold hover:underline shrink-0"
              >
                {filtersTranslation.clear || "Clear"}
              </span>
            )}
          </button>

          <input
            ref={dateInputRef}
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="absolute opacity-0 pointer-events-none w-0 h-0"
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2 min-w-0">

        {/* Selection Actions */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 min-w-0">

          <button
            type="button"
            onClick={handleSelectCurrentPage}
            disabled={currentOrders.length === 0}
            aria-pressed={allCurrentSelected}
            className={`w-full sm:w-auto min-w-0 px-3 sm:px-4 h-10 rounded-xl border text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
              allCurrentSelected
                ? "border-indigo-500 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                : "border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 hover:border-indigo-500"
            }`}
          >
            {actionsTranslation.selectCurrentPage ||
              "Select Current Page"}

            {allCurrentSelected ? " ✓" : ""}
          </button>

          {selectedOrders.length > 0 && (
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 min-w-0 w-full sm:w-auto">

              <button
                type="button"
                onClick={handleExport}
                className="w-full sm:w-auto min-w-0 px-3 sm:px-4 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileDown size={14} className="shrink-0" />

                <span className="truncate">
                  {bulkTranslation.exportSelected ||
                    "Export Selected"} ({selectedOrders.length})
                </span>
              </button>

              <button
                type="button"
                onClick={handleBulkDelete}
                className="w-full sm:w-auto min-w-0 px-3 sm:px-4 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 size={14} className="shrink-0" />

                <span className="truncate">
                  {bulkTranslation.deleteSelected ||
                    "Delete Selected"}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2 w-full min-w-0">

          <button
            type="button"
            onClick={handleExport}
            className="w-full sm:w-auto min-w-0 px-2 sm:px-4 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all"
          >
            <FileDown size={15} className="shrink-0" />

            <span className="truncate">
              {actionsTranslation.exportAll || "Export All"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="w-full sm:w-auto min-w-0 px-2 sm:px-4 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
          >
            <Plus size={16} className="shrink-0" />

            <span className="truncate">
              {actionsTranslation.addOrder || "Add Order"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrdersFilters;