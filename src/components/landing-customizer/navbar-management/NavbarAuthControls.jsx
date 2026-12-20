export default function NavbarAuthControls({
  navbar,
  updateNavbar,
  m,
}) {
  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:space-y-6 sm:p-5 md:p-6">
      <div className="min-w-0">
        <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-lg">
          {m.authenticationButtons || "Authentication Buttons"}
        </h2>

        <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400">
          {m.authenticationButtonsSubtitle ||
            "Configure guest login and registration buttons."}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40 sm:p-4">
          <label className="flex min-w-0 items-center justify-between gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span className="break-words">
              {m.showLogin || "Show Login"}
            </span>

            <input
              type="checkbox"
              checked={navbar.showLogin}
              onChange={(e) =>
                updateNavbar({ showLogin: e.target.checked })
              }
              className="h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          <input
            value={navbar.loginText || ""}
            onChange={(e) =>
              updateNavbar({ loginText: e.target.value })
            }
            placeholder={m.loginText || "Login Text"}
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />

          <p className="break-words text-xs leading-5 text-slate-400">
            {m.fallbackTextDescription}
          </p>
        </div>

        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40 sm:p-4">
          <label className="flex min-w-0 items-center justify-between gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span className="break-words">
              {m.showRegister || "Show Register"}
            </span>

            <input
              type="checkbox"
              checked={navbar.showRegister}
              onChange={(e) =>
                updateNavbar({ showRegister: e.target.checked })
              }
              className="h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          <input
            value={navbar.registerText || ""}
            onChange={(e) =>
              updateNavbar({ registerText: e.target.value })
            }
            placeholder={m.registerText || "Register Text"}
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:px-4"
          />

          <p className="break-words text-xs leading-5 text-slate-400">
            {m.fallbackTextDescription}
          </p>
        </div>
      </div>
    </div>
  );
}