import useTheme from "../../../hooks/useTheme";

function PlatformSettings({
  darkMode,
  toggleDarkMode,
  lang,
  toggleLanguage,
  emailNotifications,
  setEmailNotifications,
  browserNotifications,
  setBrowserNotifications,
  securityAlerts,
  setSecurityAlerts,
  productUpdates,
  setProductUpdates,
  marketingEmails,
  setMarketingEmails,
  maintenanceMode,
  setMaintenanceMode,
}) {
  const { t } = useTheme();

  const notificationItems = [
    {
      title: t.settingsPage.emailNotifications,
      state: emailNotifications,
      action: setEmailNotifications,
    },
    {
      title: t.settingsPage.browserNotifications,
      state: browserNotifications,
      action: setBrowserNotifications,
    },
    {
      title: t.settingsPage.securityAlerts,
      state: securityAlerts,
      action: setSecurityAlerts,
    },
    {
      title: t.settingsPage.productUpdates,
      state: productUpdates,
      action: setProductUpdates,
    },
    {
      title: t.settingsPage.marketingEmails,
      state: marketingEmails,
      action: setMarketingEmails,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      <div className="min-w-0">
        <h2 className="text-xl sm:text-2xl font-bold break-words">
          {t.settingsPage.platformSettingsTitle}
        </h2>

        <p className="text-sm text-slate-500 mt-1 break-words">
          {t.settingsPage.platformSettingsDescription}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 min-w-0">
        {/* Appearance */}
        <div
          className="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 min-w-0"
          style={{
            borderColor: "var(--border)",
            background: "var(--bg-card)",
          }}
        >
          <h3 className="font-semibold">
            {t.settingsPage.appearance}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {t.settingsPage.appearanceDescription}
          </p>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 sm:mt-6">
            <button
              onClick={() => toggleDarkMode(false)}
              className={`min-w-0 rounded-xl sm:rounded-2xl border p-2 sm:p-4 transition ${
                !darkMode
                  ? "border-indigo-500 bg-indigo-500/10"
                  : ""
              }`}
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-xl sm:text-2xl">☀️</span>
              <div className="mt-2 text-xs sm:text-sm break-words">
                {t.settingsPage.light}
              </div>
            </button>

            <button
              onClick={() => toggleDarkMode(true)}
              className={`min-w-0 rounded-xl sm:rounded-2xl border p-2 sm:p-4 transition ${
                darkMode
                  ? "border-indigo-500 bg-indigo-500/10"
                  : ""
              }`}
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-xl sm:text-2xl">🌙</span>
              <div className="mt-2 text-xs sm:text-sm break-words">
                {t.settingsPage.dark}
              </div>
            </button>

            <button
              type="button"
              className="min-w-0 rounded-xl sm:rounded-2xl border p-2 sm:p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-xl sm:text-2xl">💻</span>
              <div className="mt-2 text-xs sm:text-sm break-words">
                {t.settingsPage.system}
              </div>
            </button>
          </div>
        </div>

        {/* Language */}
        <div
          className="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 min-w-0"
          style={{
            borderColor: "var(--border)",
            background: "var(--bg-card)",
          }}
        >
          <h3 className="font-semibold">
            {t.settingsPage.language}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {t.settingsPage.languageDesc}
          </p>

          <select
            value={lang}
            onChange={() => toggleLanguage()}
            className="mt-4 w-full h-11 rounded-xl border px-3 bg-transparent outline-none bg-white dark:bg-slate-900 text-sm min-w-0"
            style={{ borderColor: "var(--border)" }}
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </div>

        {/* Notifications */}
        <div
          className="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:col-span-2 min-w-0"
          style={{
            borderColor: "var(--border)",
            background: "var(--bg-card)",
          }}
        >
          <h3 className="font-semibold">
            {t.settingsPage.notifications}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {t.settingsPage.notificationsDesc}
          </p>

          <div className="space-y-4 sm:space-y-5 mt-5 sm:mt-6">
            {notificationItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 min-w-0"
              >
                <span className="text-sm sm:text-base min-w-0 break-words">
                  {item.title}
                </span>

                <button
                  type="button"
                  onClick={() => item.action(!item.state)}
                  className={`relative shrink-0 w-14 h-8 rounded-full transition-all duration-300 ${
                    item.state
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600"
                      : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                      item.state
                        ? "translate-x-6"
                        : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Mode */}
        <div
          className="rounded-2xl sm:rounded-3xl border p-4 sm:p-6 md:col-span-2 min-w-0"
          style={{
            borderColor: "var(--border)",
            background: "var(--bg-card)",
          }}
        >
          <div className="flex items-start justify-between gap-4 sm:gap-5">
            <div className="min-w-0">
              <h3 className="font-semibold">
                {t.settingsPage.maintenanceMode}
              </h3>

              <p className="text-sm text-slate-500 mt-1 break-words">
                {t.settingsPage.maintenanceModeDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setMaintenanceMode(!maintenanceMode)
              }
              className={`relative shrink-0 w-14 h-8 rounded-full transition-all duration-300 ${
                maintenanceMode
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600"
                  : "bg-slate-300 dark:bg-slate-700"
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                  maintenanceMode
                    ? "translate-x-6"
                    : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlatformSettings;