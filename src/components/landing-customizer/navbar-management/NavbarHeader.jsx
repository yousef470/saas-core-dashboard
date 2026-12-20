export default function NavbarHeader({ m, onReset }) {
  return (
    <div className="flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="break-words text-xl font-bold text-slate-900 dark:text-white sm:text-2xl md:text-3xl">
          {m.title || "Navbar Management"}
        </h1>

        <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
          {m.subtitle ||
            "Customize navigation menus, actions, and translations."}
        </p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full shrink-0 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400 sm:w-auto"
      >
        {m.resetNavbar || "Reset Defaults"}
      </button>
    </div>
  );
}