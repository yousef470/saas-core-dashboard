export default function NavbarUserActions({
  navbar,
  updateNavbar,
  m,
}) {
  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:space-y-6 sm:p-5 md:p-6">
      <div className="min-w-0">
        <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-lg">
          {m.authenticatedUserButtons ||
            "Authenticated User Actions"}
        </h2>

        <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400">
          {m.authenticatedUserButtonsSubtitle ||
            "Customize menu options for logged-in users."}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.dashboardText || "Dashboard Text"}
          </label>

          <input
            value={navbar.dashboardText || ""}
            onChange={(e) =>
              updateNavbar({ dashboardText: e.target.value })
            }
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />

          <p className="mt-1 break-words text-xs leading-5 text-slate-400">
            {m.dashboardFallback}
          </p>
        </div>

        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {m.logoutText || "Logout Text"}
          </label>

          <input
            value={navbar.logoutText || ""}
            onChange={(e) =>
              updateNavbar({ logoutText: e.target.value })
            }
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />

          <p className="mt-1 break-words text-xs leading-5 text-slate-400">
            {m.logoutFallback}
          </p>
        </div>
      </div>
    </div>
  );
}