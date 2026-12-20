import { createPortal } from "react-dom";

export default function NavbarLinkModal({
  isOpen,
  editingLink,
  translationOptions,
  navbarLinks,
  m,
  onClose,
  onSave,
  setEditingLink,
}) {
  if (!isOpen || !editingLink) return null;

  const isEditing = navbarLinks.some(
    (link) => link.id === editingLink.id
  );

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 backdrop-blur-sm sm:p-4">
      <div className="my-auto w-full max-w-lg min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <form
          onSubmit={onSave}
          className="flex max-h-[calc(100dvh-24px)] flex-col sm:max-h-[calc(100dvh-32px)]"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-6">
            <h3 className="min-w-0 break-words text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              {isEditing
                ? "Edit Navigation Link"
                : "Add Navigation Link"}
            </h3>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              ✕
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                {m.label || "Link Label"}
              </label>

              <input
                required
                value={editingLink.label}
                onChange={(e) =>
                  setEditingLink({
                    ...editingLink,
                    label: e.target.value,
                  })
                }
                placeholder="e.g. Features"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                {m.urlAnchor || "URL Path / Anchor"}
              </label>

              <input
                required
                value={editingLink.href}
                onChange={(e) =>
                  setEditingLink({
                    ...editingLink,
                    href: e.target.value,
                  })
                }
                placeholder="#features or /pricing"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                {m.translationKey || "Translation Key"}
              </label>

              <select
                value={editingLink.translationKey}
                onChange={(e) =>
                  setEditingLink({
                    ...editingLink,
                    translationKey: e.target.value,
                  })
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
              >
                {translationOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex min-w-0 cursor-pointer items-center gap-3 pt-1">
              <input
                type="checkbox"
                checked={editingLink.enabled}
                onChange={(e) =>
                  setEditingLink({
                    ...editingLink,
                    enabled: e.target.checked,
                  })
                }
                className="h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />

              <span className="break-words text-sm font-medium text-slate-700 dark:text-slate-300">
                Enable this link in Navbar
              </span>
            </label>
          </div>

          <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-100 p-4 dark:border-slate-800 sm:flex-row sm:justify-end sm:gap-3 sm:p-6">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 sm:w-auto"
            >
              Save Link
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}