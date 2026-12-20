import useTheme from "../../../hooks/useTheme";

function SettingsOverview({
  user,
  phone,
  company,
  twoFA,
  profileCompletion,
  securityScore,
  profileTasks,
  securityTasks,
  completedProfileTasks,
  missingProfileTasks,
  completedSecurityTasks,
  missingSecurityTasks,
  setActiveTab,
  setProfileModal,
  setSecurityModal,
}) {
  const { t } = useTheme();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 min-w-0">
      {/* Quick Actions */}
      <div
        className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl border min-w-0"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <p className="text-sm text-slate-500">
          {t.settingsPage.quickActions}
        </p>

        <div className="mt-4 space-y-3">
          {!user?.avatar && (
            <button
              onClick={() => document.getElementById("avatarUpload")?.click()}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-white/10 px-3 sm:px-4 py-3 hover:border-indigo-500 hover:bg-indigo-500/5 transition text-start"
            >
              <span className="text-sm font-medium min-w-0">
                {t.settingsPage.uploadPhoto}
              </span>

              <span className="text-red-500 font-bold shrink-0">+20%</span>
            </button>
          )}

          {!phone && (
            <button
              onClick={() => setActiveTab("profile")}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-white/10 px-3 sm:px-4 py-3 hover:border-indigo-500 hover:bg-indigo-500/5 transition text-start"
            >
              <span className="text-sm font-medium min-w-0">
                {t.settingsPage.addPhone}
              </span>

              <span className="text-red-500 font-bold shrink-0">+20%</span>
            </button>
          )}

          {!twoFA && (
            <button
              onClick={() => setActiveTab("security")}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-white/10 px-3 sm:px-4 py-3 hover:border-indigo-500 hover:bg-indigo-500/5 transition text-start"
            >
              <span className="text-sm font-medium min-w-0">
                {t.settingsPage.enable2FA}
              </span>

              <span className="text-red-500 font-bold shrink-0">+20%</span>
            </button>
          )}

          {!company && (
            <button
              onClick={() => setActiveTab("profile")}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-white/10 px-3 sm:px-4 py-3 hover:border-indigo-500 hover:bg-indigo-500/5 transition text-start"
            >
              <span className="text-sm font-medium min-w-0">
                {t.settingsPage.addCompany}
              </span>

              <span className="text-amber-500 font-bold shrink-0 text-xs">
                {t.settingsPage.recommended}
              </span>
            </button>
          )}

          {user?.avatar && phone && twoFA && company && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center">
              <p className="text-emerald-500 font-bold">
                🎉 {t.settingsPage.everythingLooksGreat}
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {t.settingsPage.accountConfigured}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Profile Completion */}
      <div
        className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl border min-w-0"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <p className="text-sm text-slate-500">
          {t.settingsPage.profileCompletion}
        </p>

        <h3 className="text-2xl font-black text-slate-700 dark:text-slate-200 mt-2">
          {profileCompletion}%
        </h3>

        <div className="mt-4 h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
            style={{
              width: `${profileCompletion}%`,
            }}
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-semibold text-sm">
              {completedProfileTasks} / {profileTasks.length}{" "}
              {t.settingsPage.fieldsCompleted}
            </p>

            <p className="text-xs text-amber-500 mt-1">
              {missingProfileTasks} {t.settingsPage.remaining}
            </p>

            {profileTasks
              .filter((task) => !task.done)
              .slice(0, 2)
              .map((task) => (
                <div
                  key={task.label}
                  className="text-xs text-slate-500 mt-1 break-words"
                >
                  • {task.label}
                </div>
              ))}
          </div>

          <button
            onClick={() => setProfileModal(true)}
            className="text-indigo-500 font-semibold text-sm hover:underline shrink-0"
          >
            {t.settingsPage.view}
          </button>
        </div>
      </div>

      {/* Security Score */}
      <div
        className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl border min-w-0 md:col-span-2 xl:col-span-1"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <p className="text-sm text-slate-500">
          {t.settingsPage.securityScore}
        </p>

        <h3 className="text-2xl font-black text-emerald-500 mt-2">
          {securityScore}%
        </h3>

        <div className="mt-4 h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
            style={{
              width: `${securityScore}%`,
            }}
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-semibold text-sm">
              {completedSecurityTasks} / {securityTasks.length}{" "}
              {t.settingsPage.checks}
            </p>

            <p className="text-xs text-amber-500 mt-1">
              {missingSecurityTasks} {t.settingsPage.recommendation}
            </p>

            {securityTasks
              .filter((task) => !task.done)
              .slice(0, 2)
              .map((task) => (
                <div
                  key={task.label}
                  className="text-xs text-slate-500 mt-1 break-words"
                >
                  • {task.label}
                </div>
              ))}
          </div>

          <button
            onClick={() => setSecurityModal(true)}
            className="text-emerald-500 font-semibold text-sm hover:underline shrink-0"
          >
            {t.settingsPage.view}
          </button>
        </div>

        <p
          className={`mt-3 text-sm font-semibold ${
            securityScore >= 100
              ? "text-emerald-500"
              : securityScore >= 80
                ? "text-indigo-500"
                : securityScore >= 60
                  ? "text-yellow-500"
                  : "text-red-500"
          }`}
        >
          {securityScore >= 100
            ? t.settingsPage.securityExcellent
            : securityScore >= 80
              ? t.settingsPage.securityGood
              : securityScore >= 60
                ? t.settingsPage.securityNeedsImprovement
                : t.settingsPage.WeakSecurity}
        </p>
      </div>
    </div>
  );
}

export default SettingsOverview;