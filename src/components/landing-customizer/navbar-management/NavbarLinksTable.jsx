export default function NavbarLinksTable({
  links = [],
  m,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteLink,
  onMoveLink,
}) {
  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:space-y-6 sm:p-5 md:p-6">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-lg">
            {m.navigationLinks || "Navigation Links"}
          </h2>

          <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400">
            {m.navigationLinksSubtitle ||
              "Manage links displayed inside your header."}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="w-full shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 sm:w-auto"
        >
          + {m.addLink || "Add New Link"}
        </button>
      </div>

      <div className="min-w-0 overflow-hidden rounded-xl border border-slate-100 dark:border-slate-800">
        {links.map((link, index) => (
          <div
            key={link.id}
            className="flex min-w-0 flex-col gap-4 border-b border-slate-100 bg-white p-3 transition-colors last:border-b-0 hover:bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/30 sm:p-4"
          >
            {/* Link Information */}
            <div className="flex min-w-0 items-start gap-3">
              <span className="w-6 shrink-0 pt-0.5 text-xs font-semibold text-slate-400">
                #{index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <p className="min-w-0 break-words text-sm font-semibold text-slate-900 dark:text-white">
                    {link.label || "Untitled Link"}
                  </p>

                  {link.translationKey && (
                    <span className="max-w-full break-all rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-600 dark:border-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-400">
                      {link.translationKey}
                    </span>
                  )}
                </div>

                <p className="mt-1 break-all text-xs text-slate-400">
                  {link.href}
                </p>
              </div>
            </div>

            {/* Status and Actions */}
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <span
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium ${
                  link.enabled
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                    : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                }`}
              >
                {link.enabled ? "Active" : "Disabled"}
              </span>

              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                {/* Move Buttons */}
                <div className="flex shrink-0 items-center overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => onMoveLink(index, "up")}
                    aria-label="Move up"
                    className="p-2 text-xs text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    disabled={index === links.length - 1}
                    onClick={() => onMoveLink(index, "down")}
                    aria-label="Move down"
                    className="border-l border-slate-200 p-2 text-xs text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    ↓
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenEditModal(link)}
                  className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteLink(link.id)}
                  className="rounded-lg px-2.5 py-2 text-xs font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-950/30 sm:px-3"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {links.length === 0 && (
          <div className="p-6 text-center text-sm text-slate-400 sm:p-8">
            {m.noLinks || "No links added yet."}
          </div>
        )}
      </div>
    </div>
  );
}