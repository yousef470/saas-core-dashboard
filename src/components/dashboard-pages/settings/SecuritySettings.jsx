import { useState } from "react";
import useTheme from "../../../hooks/useTheme";
import { Eye, EyeOff } from "lucide-react";

function SecuritySettings({
  user,
  phone,
  email,
  twoFA,
  setTwoFA,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  confirmPassword,
  setConfirmPassword,
  securityScore,
  handleLogoutAllSessions,
  handleDeleteAccount,
}) {
  const { lang, t } = useTheme();

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const getPasswordStrength = () => {
    let score = 0;

    if (newPassword.length >= 8) score += 25;
    if (/[A-Z]/.test(newPassword)) score += 25;
    if (/[0-9]/.test(newPassword)) score += 25;
    if (/[^A-Za-z0-9]/.test(newPassword)) score += 25;

    return Math.min(score, 100);
  };

  const passwordRules = {
    length: newPassword.length >= 8,
    uppercase: /[A-Z]/.test(newPassword),
    number: /\d/.test(newPassword),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword),
  };

  const passwordsMatch =
    confirmPassword &&
    newPassword === confirmPassword;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Change Password */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="font-semibold text-lg">
              {t.settingsPage.changePassword}
            </h4>

            <p className="text-sm text-slate-500 mt-1">
              {t.settingsPage.changePasswordDesc}
            </p>
          </div>

          <div className="text-indigo-500 text-3xl">
            🔒
          </div>
        </div>

        <div className="space-y-4">
          {/* Current Password */}
          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.currentPassword}
            </label>

            <div className="relative">
              <input
                type={
                  showCurrentPassword
                    ? "text"
                    : "password"
                }
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
                className="w-full mt-2 h-11 px-4 rounded-xl border bg-transparent outline-none"
                style={{
                  borderColor: "var(--border)",
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowCurrentPassword(
                    !showCurrentPassword,
                  )
                }
                className={`absolute ${
                  lang === "ar"
                    ? "left-3"
                    : "right-3"
                } top-1/2 -translate-y-1/2 mt-1 text-slate-500`}
              >
                {showCurrentPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.newPassword}
            </label>

            <div className="relative">
              <input
                type={
                  showNewPassword
                    ? "text"
                    : "password"
                }
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                className="w-full mt-2 h-11 px-4 rounded-xl border bg-transparent outline-none"
                style={{
                  borderColor: "var(--border)",
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowNewPassword(
                    !showNewPassword,
                  )
                }
                className={`absolute ${
                  lang === "ar"
                    ? "left-3"
                    : "right-3"
                } top-1/2 -translate-y-1/2 mt-1 text-slate-500`}
              >
                {showNewPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Password Strength */}
          {newPassword && (
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-2">
                <span>
                  {t.settingsPage.passwordStrength}
                </span>

                <span>
                  {getPasswordStrength() < 50
                    ? t.settingsPage.passwordWeak
                    : getPasswordStrength() < 100
                      ? t.settingsPage.passwordMedium
                      : t.settingsPage.passwordStrong}
                </span>
              </div>

              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-4">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${getPasswordStrength()}%`,
                    background:
                      getPasswordStrength() < 50
                        ? "#ef4444"
                        : getPasswordStrength() < 100
                          ? "#f59e0b"
                          : "#22c55e",
                  }}
                />
              </div>

              <div className="space-y-2 text-sm">
                <div
                  className={
                    passwordRules.length
                      ? "text-emerald-500"
                      : "text-slate-500"
                  }
                >
                  ✓ {t.settingsPage.passwordRuleLength}
                </div>

                <div
                  className={
                    passwordRules.uppercase
                      ? "text-emerald-500"
                      : "text-slate-500"
                  }
                >
                  ✓ {t.settingsPage.passwordRuleUppercase}
                </div>

                <div
                  className={
                    passwordRules.number
                      ? "text-emerald-500"
                      : "text-slate-500"
                  }
                >
                  ✓ {t.settingsPage.passwordRuleNumber}
                </div>

                <div
                  className={
                    passwordRules.special
                      ? "text-emerald-500"
                      : "text-slate-500"
                  }
                >
                  ✓ {t.settingsPage.passwordRuleSpecial}
                </div>

                {confirmPassword && (
                  <p
                    className={`mt-2 text-sm ${
                      passwordsMatch
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {passwordsMatch
                      ? t.settingsPage.passwordsMatch
                      : t.settingsPage.passwordsNotMatch}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Confirm Password */}
          <div>
            <label className="text-xs text-slate-500">
              {t.settingsPage.confirmPassword}
            </label>

            <div className="relative">
              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                className="w-full mt-2 h-11 px-4 rounded-xl border bg-transparent outline-none"
                style={{
                  borderColor: "var(--border)",
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword,
                  )
                }
                className={`absolute ${
                  lang === "ar"
                    ? "left-3"
                    : "right-3"
                } top-1/2 -translate-y-1/2 mt-1 text-slate-500`}
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
            {/* Two Factor Authentication */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <h4 className="font-semibold">
              {t.settingsPage.twoFactorAuthentication}
            </h4>
          </div>

          <button
            type="button"
            onClick={() => setTwoFA(!twoFA)}
            className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
              twoFA
                ? "bg-gradient-to-r from-emerald-500 to-green-500"
                : "bg-slate-300 dark:bg-slate-700"
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
                twoFA
                  ? "translate-x-6"
                  : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <span>{t.settingsPage.status}</span>

            <span
              className={
                twoFA
                  ? "text-emerald-500 font-medium"
                  : "text-slate-500"
              }
            >
              {twoFA
                ? t.settingsPage.enabled
                : t.settingsPage.disabled}
            </span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.method}</span>
            <span>
              {t.settingsPage.authenticatorApp}
            </span>
          </div>

          <div
            className="flex justify-between items-center pt-2 border-t"
            style={{
              borderColor: "var(--border)",
            }}
          >
            <span>
              {t.settingsPage.recoveryCodes}
            </span>

            <button
              type="button"
              className="text-indigo-500 font-medium hover:underline"
            >
              {t.settingsPage.view}
            </button>
          </div>
        </div>
      </div>

      {/* Security Score */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold">
            {t.settingsPage.securityScoreDetailed}
          </h4>

          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-bold">
            {securityScore}%
          </span>
        </div>

        <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all"
            style={{
              width: `${securityScore}%`,
            }}
          />
        </div>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <span>{t.settingsPage.profilePhoto}</span>
            <span>{user?.avatar ? "✅" : "❌"}</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.emailVerified}</span>
            <span>{email ? "✅" : "❌"}</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.phoneNumber}</span>
            <span>{phone ? "✅" : "❌"}</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.password}</span>
            <span>{user?.password ? "✅" : "❌"}</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.twoFactor}</span>
            <span>{twoFA ? "✅" : "❌"}</span>
          </div>
        </div>
      </div>

      {/* Current Session */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <h3 className="font-semibold">
          {t.settingsPage.currentSession}
        </h3>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <span>{t.settingsPage.browser}</span>
            <span>Chrome</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.device}</span>
            <span>Windows 11</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.ipAddress}</span>
            <span>192.168.1.12</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.location}</span>
            <span>Alexandria, Egypt</span>
          </div>

          <div className="flex justify-between">
            <span>{t.settingsPage.lastLogin}</span>
            <span>2 Minutes Ago</span>
          </div>

          <div
            className="flex justify-between pt-2 border-t"
            style={{
              borderColor: "var(--border)",
            }}
          >
            <span>{t.settingsPage.status}</span>

            <span className="text-emerald-500 font-medium">
              {t.settingsPage.currentDevice}
            </span>
          </div>
        </div>
      </div>

      {/* Connected Devices */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <h3 className="font-semibold">
          {t.settingsPage.connectedDevices}
        </h3>

        <div className="space-y-5 mt-5 text-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Chrome</p>
              <p className="text-xs text-slate-500">
                Windows 11
              </p>
            </div>

            <button
              type="button"
              className="text-red-500 hover:underline"
            >
              {t.settingsPage.disconnect}
            </button>
          </div>

          <hr
            style={{
              borderColor: "var(--border)",
            }}
          />

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Safari</p>
              <p className="text-xs text-slate-500">
                iPhone
              </p>
            </div>

            <button
              type="button"
              className="text-red-500 hover:underline"
            >
              {t.settingsPage.disconnect}
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <h3 className="font-semibold">
          {t.settingsPage.recentActivity}
        </h3>

        <div className="mt-5 space-y-4 text-sm">
          <div className="flex justify-between">
            <span>
              {t.settingsPage.passwordChanged}
            </span>

            <span className="text-slate-500">
              {t.settingsPage.today}
            </span>
          </div>

          <div className="flex justify-between">
            <span>
              {t.settingsPage.profileUpdatedActivity}
            </span>

            <span className="text-slate-500">
              {t.settingsPage.yesterday}
            </span>
          </div>

          <div className="flex justify-between">
            <span>
              {t.settingsPage.twoFactorEnabled}
            </span>

            <span className="text-slate-500">
              {t.settingsPage.twoDaysAgo}
            </span>
          </div>
        </div>
      </div>

      {/* Security Tips */}
      <div
        className="rounded-3xl border p-6"
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <h3 className="font-semibold">
          {t.settingsPage.securityTips}
        </h3>

        <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li>✅ {t.settingsPage.tipEnable2FA}</li>
          <li>✅ {t.settingsPage.tipStrongPassword}</li>
          <li>✅ {t.settingsPage.tipChangePassword}</li>
          <li>✅ {t.settingsPage.tipRecoveryCodes}</li>
        </ul>
      </div>

      {/* Danger Zone */}
      <div className="rounded-3xl border border-red-500/20 p-6 mt-6 bg-red-500/5">
        <h4 className="font-semibold text-red-500">
          {t.settingsPage.dangerZone}
        </h4>

        <p className="text-sm text-slate-500 mt-2">
          {t.settingsPage.dangerZoneDesc}
        </p>

        <div className="flex gap-3 mt-5 flex-wrap">
          <button
            type="button"
            onClick={handleLogoutAllSessions}
            className="px-4 py-2 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 transition text-sm font-medium"
          >
            {t.settingsPage.logoutAllSessions}
          </button>

          <button
            type="button"
            onClick={handleDeleteAccount}
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition text-sm font-medium"
          >
            {t.settingsPage.deleteAccount}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SecuritySettings;