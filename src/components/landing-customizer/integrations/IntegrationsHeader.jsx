export default function IntegrationsHeader({ t, onAdd }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.integrationsPage.integrations}
        </h2>

        <p className="mt-1 text-slate-500 dark:text-slate-400">
          {t.integrationsPage.integrationsSubtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="
          rounded-xl
          bg-indigo-600
          px-5
          py-3
          font-semibold
          text-white
          shadow-lg
          shadow-indigo-500/20
          transition
          hover:bg-indigo-500
          active:scale-[0.98]
        "
      >
        + {t.integrationsPage.addIntegration}
      </button>
    </div>
  );
}

