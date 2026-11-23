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

  const isEditing = navbarLinks.some((l) => l.id === editingLink.id);

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {isEditing ? "Edit Navigation Link" : "Add Navigation Link"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-4">
          <div>
            <label className="block mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {m.label || "Link Label"}
            </label>
            <input
              required
              value={editingLink.label}
              onChange={(e) =>
                setEditingLink({ ...editingLink, label: e.target.value })
              }
              placeholder="e.g. Features"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {m.urlAnchor || "URL Path / Anchor"}
            </label>
            <input
              required
              value={editingLink.href}
              onChange={(e) =>
                setEditingLink({ ...editingLink, href: e.target.value })
              }
              placeholder="#features or /pricing"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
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
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {translationOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-3 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={editingLink.enabled}
              onChange={(e) =>
                setEditingLink({ ...editingLink, enabled: e.target.checked })
              }
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Enable this link in Navbar
            </span>
          </label>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-500 rounded-xl transition-colors"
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