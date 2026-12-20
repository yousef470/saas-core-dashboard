import { AlertTriangle, X, Trash2 } from "lucide-react";

export default function DeleteIntegrationModal({
  integration,
  onClose,
  onConfirm,
  t,
}) {
  if (!integration) {
    return null;
  }

  const title =
    integration.title?.en ||
    integration.title?.ar ||
    t.integrationsPage.newIntegration;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-3xl dark:border-white/10 dark:bg-[#111827]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-4 pt-5 sm:px-6 sm:pt-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-600 sm:h-12 sm:w-12 dark:text-red-400">
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/5 dark:hover:text-white"
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        {/* Content */}
        <div className="px-4 py-5 sm:px-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
            {t.integrationsPage.delete || "Delete Integration"}
          </h2>

          <p className="mt-3 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
            {t.integrationsPage.deleteConfirmation ||
              "Are you sure you want to delete this integration? This action cannot be undone."}
          </p>

          <div className="mt-5 break-words rounded-2xl border border-red-500/10 bg-red-500/5 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
            {title}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50/70 px-4 py-4 sm:flex-row sm:justify-end sm:gap-3 sm:px-6 dark:border-white/10 dark:bg-[#0f172a]/50">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto dark:border-white/10 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-white/5"
          >
            {t.integrationsPage.cancel || "Cancel"}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-500 active:scale-[0.98] sm:w-auto"
          >
            <Trash2 size={16} />

            {t.integrationsPage.delete || "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}