export default function IntegrationsHeader({ t, onAdd }) {
  return (
    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 className="break-words text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          {t.integrationsPage.integrations}
        </h2>

        <p className="mt-1 break-words text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
          {t.integrationsPage.integrationsSubtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 active:scale-[0.98] sm:w-auto"
      >
        + {t.integrationsPage.addIntegration}
      </button>
    </div>
  );
}