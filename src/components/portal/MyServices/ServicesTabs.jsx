import { Package, FolderKanban } from "lucide-react";

export default function ServicesTabs({
  activeTab,
  setActiveTab,
  isArabic,
}) {
  return (
    <div
      className="
        min-w-0
        rounded-3xl
        border border-slate-200
        bg-white
        p-2
        shadow-sm
        dark:border-slate-800
        dark:bg-slate-900
      "
    >
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("services")}
          className={`
            flex min-w-0 items-center justify-center gap-2
            rounded-2xl
            px-2 sm:px-4
            py-3
            text-xs sm:text-sm
            font-semibold
            transition
            ${
              activeTab === "services"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }
          `}
        >
          <Package size={18} className="shrink-0" />

          <span>{isArabic ? "الخدمات" : "Services"}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("projects")}
          className={`
            flex min-w-0 items-center justify-center gap-2
            rounded-2xl
            px-2 sm:px-4
            py-3
            text-xs sm:text-sm
            font-semibold
            transition
            ${
              activeTab === "projects"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }
          `}
        >
          <FolderKanban size={18} className="shrink-0" />

          <span>{isArabic ? "المشاريع" : "Projects"}</span>
        </button>
      </div>
    </div>
  );
}