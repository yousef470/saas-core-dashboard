export default function NavbarLinksTable({
  links = [],
  m,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteLink,
  onMoveLink,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {m.navigationLinks || "Navigation Links"}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {m.navigationLinksSubtitle || "Manage links displayed inside your header."}
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
        >
          + {m.addLink || "Add New Link"}
        </button>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden">
        {links.map((link, index) => (
          <div
            key={link.id}
            className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-slate-400 w-6">#{index + 1}</span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {link.label || "Untitled Link"}
                  </p>
                  {link.translationKey && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                      {link.translationKey}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{link.href}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  link.enabled
                    ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                }`}
              >
                {link.enabled ? "Active" : "Disabled"}
              </span>

              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden ml-2">
                <button
                  disabled={index === 0}
                  onClick={() => onMoveLink(index, "up")}
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 text-xs text-slate-600 dark:text-slate-300"
                >
                  ↑
                </button>
                <button
                  disabled={index === links.length - 1}
                  onClick={() => onMoveLink(index, "down")}
                  className="p-1.5 border-l border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 text-xs text-slate-600 dark:text-slate-300"
                >
                  ↓
                </button>
              </div>

              <button
                onClick={() => onOpenEditModal(link)}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDeleteLink(link.id)}
                className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {links.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-400">
            {m.noLinks || "No links added yet."}
          </div>
        )}
      </div>
    </div>
  );
}