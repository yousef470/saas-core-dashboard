export default function NavbarGeneralSettings({ navbar, updateNavbar, m }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-sm">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {m.generalSettings || "General Settings"}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {m.generalSettingsSubtitle || "Configure core branding and navbar status."}
        </p>
      </div>

      <label className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
        <div>
          <p className="font-semibold text-sm text-slate-900 dark:text-white">
            {m.enableNavbar || "Enable Navigation Bar"}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {m.enableNavbarDescription || "Toggle visibility of top navigation across pages."}
          </p>
        </div>
        <input
          type="checkbox"
          checked={navbar.enabled}
          onChange={(e) => updateNavbar({ enabled: e.target.checked })}
          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
      </label>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.logo || "Logo Text"}
          </label>
          <input
            value={navbar.logoText || ""}
            onChange={(e) => updateNavbar({ logoText: e.target.value })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.brandName || "Brand Name"}
          </label>
          <input
            value={navbar.brandName || ""}
            onChange={(e) => updateNavbar({ brandName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.subtitle || "Company / Subtitle"}
          </label>
          <input
            value={navbar.company || ""}
            onChange={(e) => updateNavbar({ company: e.target.value })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}