import { useEffect, useRef, useState } from "react";
import {
  Search,
  Download,
  RotateCcw,
  Plus,
  ChevronDown,
  Check,
} from "lucide-react";

export default function ProductsToolbar({
  t,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
  setCurrentPage,
  handleExport,
  setShowAddModal,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState(null);

  const statusButtonRef = useRef(null);
  const sortButtonRef = useRef(null);
  const menuRef = useRef(null);

  const statusOptions = [
    {
      value: "all",
      label: t.productsPage.toolbar.allStatus,
    },
    {
      value: "Active",
      label: t.productsPage.toolbar.active,
    },
    {
      value: "Out of Stock",
      label: t.productsPage.toolbar.outOfStock,
    },
  ];

  const sortOptions = [
    {
      value: "name",
      label: t.productsPage.toolbar.sort.name,
    },
    {
      value: "price",
      label: t.productsPage.toolbar.sort.price,
    },
    {
      value: "stock",
      label: t.productsPage.toolbar.sort.stock,
    },
    {
      value: "status",
      label: t.productsPage.toolbar.sort.status,
    },
  ];

  const handleReset = () => {
    setSearch("");
    setStatusFilter("all");
    setSortBy("name");
    setCurrentPage(1);
    setOpenMenu(null);
  };

  const closeMenu = () => {
    setOpenMenu(null);
    setMenuPosition(null);
  };

  const toggleMenu = (type, event) => {
    if (openMenu === type) {
      closeMenu();
      return;
    }

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    const menuWidth = Math.min(
      Math.max(rect.width, 160),
      window.innerWidth - 24
    );

    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - menuWidth - 12)
    );

    const estimatedHeight = type === "status" ? 150 : 190;

    const spaceBelow = window.innerHeight - rect.bottom;
    const showAbove = spaceBelow < estimatedHeight + 12;

    const top = showAbove
      ? Math.max(12, rect.top - estimatedHeight - 6)
      : rect.bottom + 6;

    setMenuPosition({
      top,
      left,
      width: menuWidth,
      maxHeight: Math.max(
        120,
        window.innerHeight - top - 12
      ),
      showAbove,
    });

    setOpenMenu(type);
  };

  const handleSelect = (type, value) => {
    if (type === "status") {
      setStatusFilter(value);
    } else {
      setSortBy(value);
    }

    setCurrentPage(1);
    closeMenu();
  };

  useEffect(() => {
    if (!openMenu) return;

    const handleOutsideClick = (event) => {
      const clickedStatusButton =
        statusButtonRef.current?.contains(event.target);

      const clickedSortButton =
        sortButtonRef.current?.contains(event.target);

      const clickedMenu =
        menuRef.current?.contains(event.target);

      if (
        !clickedStatusButton &&
        !clickedSortButton &&
        !clickedMenu
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleViewportChange = () => {
      closeMenu();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);

      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [openMenu]);

  const currentStatusLabel =
    statusOptions.find((option) => option.value === statusFilter)?.label ||
    statusOptions[0].label;

  const currentSortLabel =
    sortOptions.find((option) => option.value === sortBy)?.label ||
    sortOptions[0].label;

  const renderDropdown = (type) => {
    const isStatus = type === "status";
    const selectedLabel = isStatus
      ? currentStatusLabel
      : currentSortLabel;

    const buttonRef = isStatus ? statusButtonRef : sortButtonRef;
    const isOpen = openMenu === type;

    return (
      <button
        ref={buttonRef}
        type="button"
        onClick={(event) => toggleMenu(type, event)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full min-w-0 h-11 px-3 rounded-xl border flex items-center justify-between gap-2 transition text-xs sm:text-sm ${
          isOpen
            ? "border-indigo-500 ring-2 ring-indigo-500/10"
            : "border-slate-200 dark:border-slate-700"
        } bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200`}
      >
        <span
          dir="auto"
          className="min-w-0 flex-1 text-start truncate"
        >
          {selectedLabel}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-slate-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    );
  };

  const renderMenu = () => {
    if (!openMenu || !menuPosition) return null;

    const options =
      openMenu === "status" ? statusOptions : sortOptions;

    const selectedValue =
      openMenu === "status" ? statusFilter : sortBy;

    return (
      <div
        ref={menuRef}
        role="listbox"
        className="fixed z-[10000] overflow-y-auto overscroll-contain rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-1.5"
        style={{
          top: menuPosition.top,
          left: menuPosition.left,
          width: menuPosition.width,
          maxHeight: menuPosition.maxHeight,
        }}
      >
        {options.map((option) => {
          const isSelected = selectedValue === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => handleSelect(openMenu, option.value)}
              className={`w-full min-w-0 min-h-10 px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-start text-xs sm:text-sm transition ${
                isSelected
                  ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                  : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <span
                dir="auto"
                className="min-w-0 flex-1 whitespace-normal break-words"
              >
                {option.label}
              </span>

              {isSelected && (
                <Check size={15} className="shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <>
      <div className="w-full min-w-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-sm">
        <div className="flex flex-col gap-3 min-w-0">
          {/* Search */}
          <div className="relative w-full min-w-0">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />

            <input
              type="text"
              placeholder={t.productsPage.toolbar.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full min-w-0 h-11 pl-11 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 min-w-0">
            {/* Status Filter */}
            <div className="min-w-0 flex-1">
              {renderDropdown("status")}
            </div>

            {/* Sort Filter */}
            <div className="min-w-0 flex-1">
              {renderDropdown("sort")}
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={handleReset}
              title={t.productsPage.toolbar.resetFilters}
              className="h-11 w-full sm:w-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center gap-2 text-slate-500"
            >
              <RotateCcw size={16} />

              <span className="sm:hidden text-xs font-medium">
                {t.productsPage.toolbar.resetFilters}
              </span>
            </button>

            {/* Export */}
            <button
              type="button"
              onClick={handleExport}
              className="h-11 w-full sm:w-auto px-3 sm:px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-xs sm:text-sm font-medium flex items-center justify-center gap-2 text-slate-700 dark:text-slate-200"
            >
              <Download size={16} />

              {t.productsPage.toolbar.export}
            </button>

            {/* Add Product */}
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="col-span-2 sm:col-span-1 h-11 w-full sm:w-auto px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition flex items-center justify-center gap-2"
            >
              <Plus size={17} />

              {t.productsPage.toolbar.addProduct}
            </button>
          </div>
        </div>
      </div>

      {renderMenu()}
    </>
  );
}