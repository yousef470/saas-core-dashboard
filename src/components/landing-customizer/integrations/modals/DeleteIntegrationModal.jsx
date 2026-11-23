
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
      className="
        fixed
        inset-0
        z-[110]
        flex
        items-center
        justify-center
        bg-slate-950/60
        p-4
        backdrop-blur-sm
      "
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="
          w-full
          max-w-md
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-2xl
          dark:border-white/10
          dark:bg-[#111827]
        "
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              bg-red-500/10
              text-red-600
              dark:text-red-400
            "
          >
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              text-slate-500
              transition
              hover:bg-slate-100
              hover:text-slate-700
              dark:hover:bg-white/5
              dark:hover:text-white
            "
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t.integrationsPage.delete || "Delete Integration"}
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            {t.integrationsPage.deleteConfirmation ||
              "Are you sure you want to delete this integration? This action cannot be undone."}
          </p>

          <div
            className="
              mt-5
              rounded-2xl
              border
              border-red-500/10
              bg-red-500/5
              px-4
              py-3
              text-sm
              font-semibold
              text-slate-800
              dark:text-slate-200
            "
          >
            {title}
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            flex
            justify-end
            gap-3
            border-t
            border-slate-200
            bg-slate-50/70
            px-6
            py-4
            dark:border-white/10
            dark:bg-[#0f172a]/50
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              rounded-xl
              border
              border-slate-200
              bg-white
              px-5
              py-2.5
              text-sm
              font-semibold
              text-slate-700
              transition
              hover:bg-slate-100
              dark:border-white/10
              dark:bg-[#111827]
              dark:text-slate-300
              dark:hover:bg-white/5
            "
          >
            {t.integrationsPage.cancel || "Cancel"}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-red-600
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-red-500/20
              transition
              hover:bg-red-500
              active:scale-[0.98]
            "
          >
            <Trash2 size={16} />

            {t.integrationsPage.delete || "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

