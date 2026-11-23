import { useContext, useState } from "react";
import { PermissionContext } from "../../../context/permission-context";
import useTheme from "../../../hooks/useTheme";

function PermissionsSettings() {
  // افترضنا أن useTheme تُرجع أيضاً اللغة الحالية lang (مثلاً 'ar' أو 'en')
  const { t, lang = "ar" } = useTheme();

  const {
    permissions,
    roles,
    modules,
    updatePermission,
    resetRolePermissions,
  } = useContext(PermissionContext);

  const [selectedRole, setSelectedRole] = useState("admin");

  const selectedRoleData = roles?.find((role) => role.id === selectedRole);
  const isOwner = selectedRole === "owner";

  // دالة مساعدة لضمان إرجاع نص دائماً سواء كان القادم Object أو String
  const getLocalizedText = (value) => {
    if (typeof value === "object" && value !== null) {
      return value[lang] || value.en || value.ar || "";
    }
    return value || "";
  };

  const getPermissionValue = (moduleId, permission) => {
    if (isOwner) return true;
    return Boolean(permissions?.[selectedRole]?.[moduleId]?.[permission]);
  };

  const handlePermissionChange = (moduleId, permission, value) => {
    if (isOwner) return;
    updatePermission(selectedRole, moduleId, permission, value);
  };

  const handleReset = () => {
    if (isOwner) return;

    const rawConfirm = getLocalizedText(t?.settingsPage?.permissions?.resetConfirm);
    const roleName = getLocalizedText(selectedRoleData?.name);

    const confirmed = window.confirm(
      rawConfirm.replace("{role}", roleName)
    );

    if (!confirmed) return;
    resetRolePermissions(selectedRole);
  };

  const actionKeys = ["view", "create", "edit", "delete", "manage"];

  return (
    <div className="max-w-6xl mx-auto space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {getLocalizedText(t?.settingsPage?.permissions?.title)}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {getLocalizedText(t?.settingsPage?.permissions?.description)}
          </p>
        </div>

        {/* Role Select Bar */}
        <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800/60 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700/50">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="h-10 px-3 pr-8 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-medium text-sm border-0 outline-none shadow-sm focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
          >
            {roles?.map((role) => (
              <option key={role.id} value={role.id}>
                {getLocalizedText(role.name)}
              </option>
            ))}
          </select>

          {!isOwner && (
            <button
              type="button"
              onClick={handleReset}
              className="h-10 px-4 rounded-xl text-xs font-semibold text-red-600 hover:text-white border border-red-500/30 hover:bg-red-500 active:scale-95 transition-all duration-200"
            >
              {getLocalizedText(t?.settingsPage?.permissions?.reset)}
            </button>
          )}
        </div>
      </div>

      {/* Role Context Alert */}
      {isOwner && (
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 backdrop-blur-sm">
          <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
            Protected
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {getLocalizedText(t?.settingsPage?.permissions?.ownerFullAccess)}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {getLocalizedText(t?.settingsPage?.permissions?.ownerProtected)}
            </p>
          </div>
        </div>
      )}

      {/* Permissions Table Container */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 shadow-xl shadow-slate-100 dark:shadow-none overflow-hidden">
        
        {/* Table Header Row */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50/80 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-400 items-center">
          <div className="col-span-5 md:col-span-4">
            {getLocalizedText(t?.settingsPage?.permissions?.module)}
          </div>
          <div className="col-span-7 md:col-span-8 grid grid-cols-5 gap-2 text-center">
            {actionKeys.map((key) => (
              <span key={key} className="truncate">
                {getLocalizedText(t?.settingsPage?.permissions?.[key])}
              </span>
            ))}
          </div>
        </div>

        {/* Dynamic Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
          {modules?.map((module) => (
            <div
              key={module.id}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
            >
              {/* Module Info */}
              <div className="col-span-5 md:col-span-4 flex flex-col justify-center">
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                  {getLocalizedText(module.name)}
                </span>
                <span className="text-xs text-slate-400 font-mono mt-0.5">
                  {module.id}
                </span>
              </div>

              {/* Action Checkboxes */}
              <div className="col-span-7 md:col-span-8 grid grid-cols-5 gap-2 items-center">
                {actionKeys.map((action) => {
                  const supported = module.permissions?.includes(action);
                  const checked = getPermissionValue(module.id, action);

                  if (!supported) {
                    return (
                      <div
                        key={action}
                        className="flex justify-center items-center py-2"
                      >
                        <span className="w-2 h-0.5 rounded bg-slate-200 dark:bg-slate-800" />
                      </div>
                    );
                  }

                  return (
                    <div key={action} className="flex justify-center items-center">
                      <button
                        type="button"
                        disabled={isOwner}
                        onClick={() =>
                          handlePermissionChange(
                            module.id,
                            action,
                            !checked
                          )
                        }
                        className={`group relative w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-200 ${
                          checked
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500"
                            : "bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-transparent"
                        } ${
                          isOwner
                            ? "cursor-not-allowed opacity-60"
                            : "active:scale-90"
                        }`}
                        title={`${action} - ${getLocalizedText(module.name)}`}
                      >
                        <svg
                          className={`w-4 h-4 stroke-[3] transition-transform duration-200 ${
                            checked ? "scale-100 stroke-current" : "scale-0"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-2 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {getLocalizedText(t?.settingsPage?.permissions?.changesSavedAutomatically)}
        </span>
        <div className="font-medium">
          {getLocalizedText(t?.settingsPage?.permissions?.role)}:{" "}
          <span className="font-bold text-indigo-500">
            {getLocalizedText(selectedRoleData?.name)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default PermissionsSettings;