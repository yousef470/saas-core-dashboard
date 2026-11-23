import { useState } from "react";
import useShowcase from "../hooks/useShowcase";
import ShowcaseCard from "../components/landing-customizer/showcase/ShowcaseCard";
import ShowcaseModal from "../components/landing-customizer/showcase/ShowcaseModal"; 
import useTheme from "../hooks/useTheme";
import { Plus, LayoutGrid, CheckCircle2, EyeOff } from "lucide-react";

export default function ShowcaseManagement() {
  const { pages } = useShowcase();
  const { t } = useTheme();

  // حالات التحكم بفتح المودال والتعديل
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
    <div>
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <LayoutGrid className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t?.showcaseManagement?.title || "Showcase Management"}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t?.showcaseManagement?.subtitle || "Manage demo pages and showcase items for your landing page."}
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span>{t?.showcaseManagement?.addItem || "Add Showcase Item"}</span>
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.showcaseManagement?.totalItems || "Total Items"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
              <LayoutGrid size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {totalPages}
          </h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.showcaseManagement?.activeItems || "Active"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {activePages}
          </h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.showcaseManagement?.hiddenItems || "Hidden"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
              <EyeOff size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {disabledPages}
          </h2>
        </div>
      </div>

      {/* Cards List */}
      <div className="grid gap-6">
        {pages.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 mb-4">
              <LayoutGrid size={24} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t?.showcaseManagement?.noItemsTitle || "No showcase items yet"}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm">
              {t?.showcaseManagement?.noItemsSubtitle || "Get started by adding your first showcase page to feature in your application."}
            </p>
            <button
              onClick={handleOpenAdd}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-indigo-500 transition"
            >
              <Plus size={14} />
              <span>{t?.showcaseManagement?.addItem || "Add Showcase Item"}</span>
            </button>
          </div>
        ) : (
          pages.map((page) => (
            <ShowcaseCard key={page.id} page={page} onEdit={handleOpenEdit} />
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