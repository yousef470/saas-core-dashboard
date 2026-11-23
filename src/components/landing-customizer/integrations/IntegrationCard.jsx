import {
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
  Pencil,
  Trash2,
} from "lucide-react";

const ICON_COMPONENTS = {
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
};

export default function IntegrationCard({
  item,
  t,
  onEdit,
  onDelete,
}) {
  const Icon = ICON_COMPONENTS[item.icon] || Atom;

  const title =
    item.title?.en ||
    item.title?.ar ||
    t.integrationsPage.newIntegration;

  const description =
    item.desc?.en ||
    item.desc?.ar ||
    "—";

  const badge =
    item.badge?.en ||
    item.badge?.ar ||
    "—";

  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200/80
        bg-white
        shadow-xl
        shadow-slate-200/50
        transition-all
        duration-300
        hover:border-indigo-200
        hover:shadow-indigo-500/10
        dark:border-white/10
        dark:bg-[#111827]
        dark:shadow-none
        dark:hover:border-white/20
      "
    >
      {/* Header */}
      <div
        className="
          flex
          flex-wrap
          items-center
          justify-between
          gap-4
          border-b
          border-slate-200
          px-6
          py-5
          dark:border-white/10
        "
      >
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-indigo-500/10
              text-indigo-600
              dark:text-indigo-400
            "
          >
            <Icon size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
              {title}
            </h3>

            <div className="mt-1 flex items-center gap-2">
              <span
                className={`
                  h-2
                  w-2
                  rounded-full
                  ${item.enabled ? "bg-emerald-500" : "bg-slate-400"}
                `}
              />

              <span
                className={`
                  text-xs
                  font-semibold
                  ${
                    item.enabled
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-500 dark:text-slate-400"
                  }
                `}
              >
                {item.enabled
                  ? t.integrationsPage.active
                  : t.integrationsPage.hidden}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white
              px-4
              py-2.5
              text-sm
              font-semibold
              text-slate-700
              transition
              hover:border-indigo-300
              hover:bg-indigo-50
              hover:text-indigo-600
              dark:border-white/10
              dark:bg-[#0f172a]
              dark:text-slate-300
              dark:hover:border-indigo-500/30
              dark:hover:bg-indigo-500/10
              dark:hover:text-indigo-400
            "
          >
            <Pencil size={15} />
            {t.integrationsPage.edit || "Edit"}
          </button>

          <button
            type="button"
            onClick={() => onDelete(item)}
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              border
              border-red-500/20
              bg-red-500/10
              px-4
              py-2.5
              text-sm
              font-semibold
              text-red-600
              transition
              hover:bg-red-500
              hover:text-white
              dark:text-red-400
            "
          >
            <Trash2 size={15} />
            {t.integrationsPage.delete}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="grid gap-6 p-6 md:grid-cols-2">
        <InfoBlock
          label={t.integrationsPage.description}
          value={description}
        />

        <InfoBlock
          label={t.integrationsPage.badge}
          value={badge}
          badge
        />
      </div>
    </div>
  );
}

function InfoBlock({
  label,
  value,
  badge = false,
}) {
  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>

      {badge ? (
        <span
          className="
            inline-flex
            rounded-full
            bg-indigo-500/10
            px-3
            py-1.5
            text-sm
            font-semibold
            text-indigo-600
            dark:text-indigo-400
          "
        >
          {value}
        </span>
      ) : (
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
          {value}
        </p>
      )}
    </div>
  );
}

