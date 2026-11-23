export default function NavbarAuthControls({ navbar, updateNavbar, m }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-sm">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {m.authenticationButtons || "Authentication Buttons"}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {m.authenticationButtonsSubtitle || "Configure guest login and registration buttons."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
          <label className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{m.showLogin || "Show Login"}</span>
            <input
              type="checkbox"
              checked={navbar.showLogin}
              onChange={(e) => updateNavbar({ showLogin: e.target.checked })}
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
          <input
            value={navbar.loginText || ""}
            onChange={(e) => updateNavbar({ loginText: e.target.value })}
            placeholder={m.loginText || "Login Text"}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="text-xs text-slate-400">{m.fallbackTextDescription}</p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
          <label className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{m.showRegister || "Show Register"}</span>
            <input
              type="checkbox"
              checked={navbar.showRegister}
              onChange={(e) => updateNavbar({ showRegister: e.target.checked })}
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
          <input
            value={navbar.registerText || ""}
            onChange={(e) => updateNavbar({ registerText: e.target.value })}
            placeholder={m.registerText || "Register Text"}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <p className="text-xs text-slate-400">{m.fallbackTextDescription}</p>
        </div>
      </div>
    </div>
  );
}