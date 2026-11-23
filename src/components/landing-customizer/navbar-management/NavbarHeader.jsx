export default function NavbarHeader({ m, onReset }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {m.title || "Navbar Management"}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {m.subtitle || "Customize navigation menus, actions, and translations."}
        </p>
      </div>

      <button
        onClick={onReset}
        className="px-4 py-2 text-sm font-medium rounded-xl border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors"
      >
        {m.resetNavbar || "Reset Defaults"}
      </button>
    </div>
  );
}