
export default function IntegrationsSettings({ integrations, t }) {
  const renderValue = (value, fallback = "—") => {
    return value || fallback;
  };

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
        dark:border-white/10
        dark:bg-[#111827]
        dark:shadow-none
      "
    >
      <div
        className="
          flex
          items-center
          justify-between
          gap-4
          border-b
          border-slate-200
          bg-slate-50
          px-6
          py-5
          dark:border-white/10
          dark:bg-[#1e293b]/50
        "
      >
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t.integrationsPage.sectionSettings}
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.integrationsPage.sectionSettingsSubtitle}
          </p>
        </div>

        <div
          className={`
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            px-3.5
            py-2
            text-xs
            font-semibold
            ${
              integrations.enabled
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "border-slate-200 bg-white text-slate-500 dark:border-white/10 dark:bg-[#0f172a]"
            }
          `}
        >
          <span
            className={`
              h-2
              w-2
              rounded-full
              ${
                integrations.enabled
                  ? "bg-emerald-500"
                  : "bg-slate-400"
              }
            `}
          />

          {integrations.enabled
            ? t.integrationsPage.visible
            : t.integrationsPage.hidden}
        </div>
      </div>

      <div className="grid gap-6 p-6">
        {/* Badge */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.integrationsPage.badge}
          </h3>

          <div className="grid gap-4 lg:grid-cols-2">
            <DisplayField
              label={t.integrationsPage.english}
              value={renderValue(integrations.badge?.en)}
              dir="ltr"
            />

            <DisplayField
              label={t.integrationsPage.arabic}
              value={renderValue(integrations.badge?.ar)}
              dir="rtl"
            />
          </div>
        </div>

        {/* Title */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.integrationsPage.titleLabel}
          </h3>

          <div className="grid gap-4 lg:grid-cols-2">
            <DisplayField
              label={t.integrationsPage.english}
              value={renderValue(integrations.title?.en)}
              dir="ltr"
            />

            <DisplayField
              label={t.integrationsPage.arabic}
              value={renderValue(integrations.title?.ar)}
              dir="rtl"
            />
          </div>
        </div>

        {/* Subtitle */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.integrationsPage.subtitleLabel}
          </h3>

          <div className="grid gap-4 lg:grid-cols-2">
            <DisplayField
              label={t.integrationsPage.english}
              value={renderValue(integrations.subtitle?.en)}
              dir="ltr"
              multiline
            />

            <DisplayField
              label={t.integrationsPage.arabic}
              value={renderValue(integrations.subtitle?.ar)}
              dir="rtl"
              multiline
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function DisplayField({
  label,
  value,
  dir,
  multiline = false,
}) {
  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <div
        dir={dir}
        className={`
          rounded-xl
          border
          border-slate-200
          bg-slate-50/70
          px-4
          py-3
          text-sm
          text-slate-700
          dark:border-white/10
          dark:bg-[#0f172a]
          dark:text-slate-300
          ${multiline ? "min-h-[92px] leading-6" : ""}
        `}
      >
        {value}
      </div>
    </div>
  );
}

