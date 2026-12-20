export default function NavbarGeneralSettings({
  navbar,
  updateNavbar,
  m,
}) {
  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:space-y-6 sm:p-5 md:p-6">
      <div className="min-w-0">
        <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-lg">
          {m.generalSettings || "General Settings"}
        </h2>

        <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400">
          {m.generalSettingsSubtitle ||
            "Configure core branding and navbar status."}
        </p>
      </div>

      <label className="flex min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50 sm:p-4">
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-slate-900 dark:text-white">
            {m.enableNavbar || "Enable Navigation Bar"}
          </p>

          <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400">
            {m.enableNavbarDescription ||
              "Toggle visibility of top navigation across pages."}
          </p>
        </div>

        <input
          type="checkbox"
          checked={navbar.enabled}
          onChange={(e) =>
            updateNavbar({ enabled: e.target.checked })
          }
          className="h-5 w-5 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
      </label>

      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-3">
        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.logo || "Logo Text"}
          </label>

          <input
            value={navbar.logoText || ""}
            onChange={(e) =>
              updateNavbar({ logoText: e.target.value })
            }
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />
        </div>

        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.brandName || "Brand Name"}
          </label>

          <input
            value={navbar.brandName || ""}
            onChange={(e) =>
              updateNavbar({ brandName: e.target.value })
            }
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />
        </div>

        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.subtitle || "Company / Subtitle"}
          </label>

          <input
            value={navbar.company || ""}
            onChange={(e) =>
              updateNavbar({ company: e.target.value })
            }
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />
        </div>
      </div>
    </div>
  );
}