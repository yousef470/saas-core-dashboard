import useTheme from "../../../hooks/useTheme";

function SettingsHeader() {
  const { t } = useTheme();

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-normal bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
        {t.settingsPage.title}
      </h1>

      <p
        className="text-sm mt-1"
        style={{ color: "var(--text-muted)" }}
      >
        {t.settingsPage.subtitle}
      </p>
    </div>
  );
}

export default SettingsHeader;