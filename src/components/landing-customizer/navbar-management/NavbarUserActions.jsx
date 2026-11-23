export default function NavbarUserActions({ navbar, updateNavbar, m }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-sm">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {m.authenticatedUserButtons || "Authenticated User Actions"}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {m.authenticatedUserButtonsSubtitle || "Customize menu options for logged-in users."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.dashboardText || "Dashboard Text"}
          </label>
          <input
            value={navbar.dashboardText || ""}
            onChange={(e) => updateNavbar({ dashboardText: e.target.value })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="mt-1 text-xs text-slate-400">{m.dashboardFallback}</p>
        </div>

        <div>
          <label className="block mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.logoutText || "Logout Text"}
          </label>
          <input
            value={navbar.logoutText || ""}
            onChange={(e) => updateNavbar({ logoutText: e.target.value })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="mt-1 text-xs text-slate-400">{m.logoutFallback}</p>
        </div>
      </div>
    </div>
  );
}