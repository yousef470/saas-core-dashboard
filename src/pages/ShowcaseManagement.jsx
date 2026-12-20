import { useState } from "react";
import useShowcase from "../hooks/useShowcase";
import ShowcaseCard from "../components/landing-customizer/showcase/ShowcaseCard";
import ShowcaseModal from "../components/landing-customizer/showcase/ShowcaseModal";
import useTheme from "../hooks/useTheme";
import { Plus, LayoutGrid, CheckCircle2, EyeOff } from "lucide-react";

export default function ShowcaseManagement() {
  const { pages } = useShowcase();
  const { t } = useTheme();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);

  const totalPages = pages.length;
  const activePages = pages.filter((p) => p.enabled).length;
  const disabledPages = pages.filter((p) => !p.enabled).length;

  const handleOpenAdd = () => {
    setEditingPage(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (page) => {
    setEditingPage(page);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPage(null);
  };

  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="space-y-5 sm:space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                <LayoutGrid className="h-5 w-5" />
              </div>

              <h1 className="min-w-0 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {t?.showcaseManagement?.title || "Showcase Management"}
              </h1>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400 sm:text-sm">
              {t?.showcaseManagement?.subtitle ||
                "Manage demo pages and showcase items for your landing page."}
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-colors hover:bg-indigo-500 active:scale-[0.98] sm:w-auto sm:py-2.5"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>
              {t?.showcaseManagement?.addItem || "Add Showcase Item"}
            </span>
          </button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {/* Total Items */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-wider">
                {t?.showcaseManagement?.totalItems || "Total Items"}
              </span>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                <LayoutGrid size={16} />
              </div>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {totalPages}
            </h2>
          </div>

          {/* Active Items */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-wider">
                {t?.showcaseManagement?.activeItems || "Active"}
              </span>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                <CheckCircle2 size={16} />
              </div>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 sm:text-3xl">
              {activePages}
            </h2>
          </div>

          {/* Hidden Items */}
          <div className="col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/5 sm:col-span-1 sm:rounded-3xl sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-wider">
                {t?.showcaseManagement?.hiddenItems || "Hidden"}
              </span>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
                <EyeOff size={16} />
              </div>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold text-amber-600 dark:text-amber-400 sm:text-3xl">
              {disabledPages}
            </h2>
          </div>
        </div>

        {/* Cards List */}
        <div className="grid min-w-0 gap-4 sm:gap-6">
          {pages.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl sm:p-12">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                <LayoutGrid size={24} />
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t?.showcaseManagement?.noItemsTitle ||
                  "No showcase items yet"}
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-6 text-slate-500 dark:text-slate-400">
                {t?.showcaseManagement?.noItemsSubtitle ||
                  "Get started by adding your first showcase page to feature in your application."}
              </p>

              <button
                onClick={handleOpenAdd}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-indigo-500 active:scale-[0.98]"
              >
                <Plus size={14} />
                <span>
                  {t?.showcaseManagement?.addItem || "Add Showcase Item"}
                </span>
              </button>
            </div>
          ) : (
            pages.map((page) => (
              <ShowcaseCard
                key={page.id}
                page={page}
                onEdit={handleOpenEdit}
              />
            ))
          )}
        </div>
      </div>

      {/* Showcase Modal Component */}
      <ShowcaseModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        initialData={editingPage}
      />
    </div>
  );
}