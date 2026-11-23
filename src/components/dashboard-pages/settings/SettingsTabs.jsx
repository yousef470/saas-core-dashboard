import useTheme from "../../../hooks/useTheme";

function SettingsTabs({
  activeTab,
  setActiveTab,
  canManageSettings,
}) {
  const { t } = useTheme();

  const tabs = [
    {
      id: "profile",
      label: t.settingsPage.profileTab,
    },
    {
      id: "system",
      label: t.settingsPage.platformTab,
    },
    {
      id: "security",
      label: t.settingsPage.securityTab,
    },
  ];

  if (canManageSettings) {
    tabs.push(
      {
        id: "roles",
        label:
          t.settingsPage.rolesTab ||
          "Roles",
      },
      {
        id: "permissions",
        label:
          t.settingsPage.permissionsTab ||
          "Permissions",
      },
      {
        id: "jobTitles",
        label:
          t.settingsPage.jobTitlesTab ||
          "Job Titles",
      }
    );
  }

  return (
    <div
      className="flex gap-2 p-2 rounded-2xl overflow-x-auto"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveTab(tab.id)}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all -mb-[2px] whitespace-nowrap ${
            activeTab === tab.id
              ? "border-indigo-600 text-indigo-600 dark:text-white dark:border-white"
              : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default SettingsTabs;