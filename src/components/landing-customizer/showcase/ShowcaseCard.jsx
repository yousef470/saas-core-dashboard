import { useState } from "react";
import useShowcase from "../../../hooks/useShowcase";
import useTheme from "../../../hooks/useTheme";
import { Edit3, Trash2, ExternalLink, ShieldAlert, AlertTriangle } from "lucide-react";

export default function ShowcaseCard({ page, onEdit }) {
  const { updatePage, deletePage } = useShowcase();
  const { t, isRTL } = useTheme();

  // حالة التحكم بفتح وإغلاق مودال تأكيد الحذف
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const getLocalizedText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return isRTL ? field.ar || field.en || "" : field.en || field.ar || "";
  };

  const title = getLocalizedText(page.title);
  const description = getLocalizedText(page.description);
  const badge = getLocalizedText(page.badge);

  const handleConfirmDelete = () => {
    deletePage(page.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          {page.image ? (
            <img
              src={page.image}
              alt={title}
              className="h-16 w-24 shrink-0 rounded-2xl object-cover border border-slate-100 dark:border-white/10"
            />
          ) : (
            <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-white/5 dark:text-slate-500">
              <ShieldAlert size={24} />
            </div>
          )}

          <div className="space-y-1 overflow-hidden">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-slate-900 dark:text-white truncate">
                {title || page.slug}
              </h3>
              {badge && (
                <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                  {badge}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
              {description || page.slug}
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-medium dark:bg-white/10">
                {page.category || "dashboards"}
              </span>
              <span>•</span>
              <a
                href={page.slug}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                <span>/{page.slug}</span>
                <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </div>

        {/* Actions & Toggle */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0 dark:border-white/5">
          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer me-2">
            <input
              type="checkbox"
              checked={page.enabled ?? true}
              onChange={(e) => updatePage(page.id, { ...page, enabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
          </label>

          <button
            onClick={() => onEdit(page)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-indigo-500/20 dark:hover:text-indigo-400 transition"
            title={t?.common?.edit || "Edit"}
          >
            <Edit3 size={16} />
          </button>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-rose-500/20 dark:hover:text-rose-400 transition"
            title={t?.common?.delete || "Delete"}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 border border-slate-100 dark:border-white/10">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t?.showcaseManagement?.deleteConfirmTitle || "Delete Showcase Item"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t?.showcaseManagement?.deleteConfirmMessage ||
                    `Are you sure you want to delete "${title || page.slug}"? This action cannot be undone.`}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5 transition"
              >
                {t?.common?.cancel || "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-rose-600/20 hover:bg-rose-500 transition active:scale-95"
              >
                {t?.common?.delete || "Delete Item"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}