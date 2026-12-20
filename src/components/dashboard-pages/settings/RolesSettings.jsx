import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ShieldCheck,
  Shield,
  RotateCcw,
} from "lucide-react";
import useTheme from "../../../hooks/useTheme";
import {
  getRoles,
  addRole,
  updateRole,
  deleteRole,
  resetRoles,
} from "../../../services/roleService";

function RolesSettings() {
  const { t } = useTheme();

  const [roles, setRoles] = useState(() =>
    getRoles()
  );

  const [newRoleNameEn, setNewRoleNameEn] = useState("");
  const [newRoleNameAr, setNewRoleNameAr] = useState("");

  const [editingRoleId, setEditingRoleId] = useState(null);
  const [editingRoleNameEn, setEditingRoleNameEn] =
    useState("");
  const [editingRoleNameAr, setEditingRoleNameAr] =
    useState("");

  const [error, setError] = useState("");

  useEffect(() => {
    const handleRolesUpdate = () => {
      setRoles(getRoles());
    };

    window.addEventListener(
      "rolesUpdated",
      handleRolesUpdate
    );

    return () => {
      window.removeEventListener(
        "rolesUpdated",
        handleRolesUpdate
      );
    };
  }, []);

  const handleAddRole = () => {
    setError("");

    const result = addRole({
      en: newRoleNameEn,
      ar: newRoleNameAr,
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    setNewRoleNameEn("");
    setNewRoleNameAr("");
  };

  const handleStartEdit = (role) => {
    if (role.system) return;

    setError("");
    setEditingRoleId(role.id);

    setEditingRoleNameEn(
      typeof role.name === "object"
        ? role.name.en || ""
        : role.name || ""
    );

    setEditingRoleNameAr(
      typeof role.name === "object"
        ? role.name.ar || ""
        : ""
    );
  };

  const handleCancelEdit = () => {
    setEditingRoleId(null);
    setEditingRoleNameEn("");
    setEditingRoleNameAr("");
  };

  const handleSaveEdit = (roleId) => {
    setError("");

    const result = updateRole(roleId, {
      en: editingRoleNameEn,
      ar: editingRoleNameAr,
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    handleCancelEdit();
  };

  const handleDeleteRole = (role) => {
    if (role.system) return;

    const roleName =
      typeof role.name === "object"
        ? role.name.en || role.name.ar || ""
        : role.name;

    const confirmed = window.confirm(
      `Are you sure you want to delete the "${roleName}" role?`
    );

    if (!confirmed) return;

    setError("");

    const result = deleteRole(role.id);

    if (!result.success) {
      setError(result.message);
    }
  };

  const handleResetRoles = () => {
    const confirmed = window.confirm(
      "Reset roles to the default system roles? Custom roles will be removed."
    );

    if (!confirmed) return;

    setError("");
    resetRoles();
  };

  const getRoleDisplayName = (role) => {
    if (typeof role.name === "object") {
      return (
        role.name.en ||
        role.name.ar ||
        ""
      );
    }

    return role.name || "";
  };

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">

      {/* Header */}
      <div className="min-w-0">
        <h2 className="text-xl sm:text-2xl font-bold break-words">
          {t.settingsPage.roles?.title || "Roles"}
        </h2>

        <p className="text-sm text-slate-500 mt-1 break-words">
          {t.settingsPage.roles?.description ||
            "Create and manage roles for your team members."}
        </p>
      </div>

      {/* Add Role */}
      <div
        className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl border min-w-0"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex flex-col md:flex-row gap-3 min-w-0">

          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-3">

            {/* English */}
            <input
              type="text"
              value={newRoleNameEn}
              onChange={(e) =>
                setNewRoleNameEn(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddRole();
                }
              }}
              placeholder={
                t.settingsPage.roles
                  ?.newRoleEnglishPlaceholder ||
                "Role name in English..."
              }
              className="w-full min-w-0 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:border-indigo-500 text-sm sm:text-base"
              style={{
                borderColor: "var(--border)",
              }}
            />

            {/* Arabic */}
            <input
              type="text"
              value={newRoleNameAr}
              onChange={(e) =>
                setNewRoleNameAr(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddRole();
                }
              }}
              placeholder={
                t.settingsPage.roles
                  ?.newRoleArabicPlaceholder ||
                "اسم الدور بالعربية..."
              }
              dir="rtl"
              className="w-full min-w-0 h-11 sm:h-12 px-3 sm:px-4 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:border-indigo-500 text-sm sm:text-base"
              style={{
                borderColor: "var(--border)",
              }}
            />

          </div>

          <button
            type="button"
            onClick={handleAddRole}
            className="w-full md:w-auto shrink-0 h-11 sm:h-12 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition flex items-center justify-center gap-2"
          >
            <Plus size={18} />

            {t.settingsPage.roles?.add ||
              "Add Role"}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-500 mt-3 break-words">
            {error}
          </p>
        )}
      </div>

      {/* Roles List */}
      <div
        className="rounded-2xl sm:rounded-3xl border overflow-hidden min-w-0"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="px-4 sm:px-6 py-4 border-b text-xs font-bold uppercase tracking-wider text-slate-500"
          style={{
            borderColor: "var(--border)",
          }}
        >
          {t.settingsPage.roles?.listTitle ||
            "Available Roles"}
        </div>

        <div>
          {roles.map((role) => {
            const isEditing =
              editingRoleId === role.id;

            return (
              <div
                key={role.id}
                className="px-3 sm:px-6 py-4 sm:py-5 border-b last:border-b-0"
                style={{
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 min-w-0">

                  {/* Role Info */}
                  <div className="flex items-start sm:items-center gap-3 min-w-0">

                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        role.system
                          ? "bg-indigo-500/10 text-indigo-500"
                          : "bg-slate-500/10 text-slate-500"
                      }`}
                    >
                      {role.system ? (
                        <ShieldCheck size={21} />
                      ) : (
                        <Shield size={21} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">

                      {isEditing ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">

                          {/* English Edit */}
                          <input
                            type="text"
                            value={editingRoleNameEn}
                            onChange={(e) =>
                              setEditingRoleNameEn(
                                e.target.value
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleSaveEdit(
                                  role.id
                                );
                              }

                              if (e.key === "Escape") {
                                handleCancelEdit();
                              }
                            }}
                            autoFocus
                            placeholder="English name"
                            className="w-full min-w-0 h-10 px-3 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:border-indigo-500 text-sm"
                            style={{
                              borderColor:
                                "var(--border)",
                            }}
                          />

                          {/* Arabic Edit */}
                          <input
                            type="text"
                            value={editingRoleNameAr}
                            onChange={(e) =>
                              setEditingRoleNameAr(
                                e.target.value
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleSaveEdit(
                                  role.id
                                );
                              }

                              if (e.key === "Escape") {
                                handleCancelEdit();
                              }
                            }}
                            placeholder="الاسم بالعربية"
                            dir="rtl"
                            className="w-full min-w-0 h-10 px-3 rounded-xl border bg-white dark:bg-slate-900 outline-none focus:border-indigo-500 text-sm"
                            style={{
                              borderColor:
                                "var(--border)",
                            }}
                          />

                        </div>
                      ) : (
                        <div className="min-w-0">
                          <p className="font-semibold break-words">
                            {getRoleDisplayName(role)}
                          </p>

                          {typeof role.name ===
                            "object" &&
                            role.name.ar && (
                              <p className="text-sm text-slate-500 break-words mt-0.5">
                                {role.name.ar}
                              </p>
                            )}
                        </div>
                      )}

                      <p className="text-xs text-slate-500 mt-1">
                        {role.system
                          ? t.settingsPage.roles
                              ?.systemRole ||
                            "System Role"
                          : t.settingsPage.roles
                              ?.customRole ||
                            "Custom Role"}
                      </p>

                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-wrap md:justify-end">

                    {role.system ? (
                      <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-500/10 text-slate-500">
                        {t.settingsPage.roles
                          ?.protected ||
                          "Protected"}
                      </span>
                    ) : isEditing ? (
                      <>
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          className="flex-1 sm:flex-none h-10 px-4 rounded-xl border hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm"
                          style={{
                            borderColor:
                              "var(--border)",
                          }}
                        >
                          {t.settingsPage.roles
                            ?.cancel ||
                            "Cancel"}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleSaveEdit(
                              role.id
                            )
                          }
                          className="flex-1 sm:flex-none h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition text-sm"
                        >
                          {t.settingsPage.roles
                            ?.save ||
                            "Save"}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            handleStartEdit(role)
                          }
                          className="w-10 h-10 rounded-xl border flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                          style={{
                            borderColor:
                              "var(--border)",
                          }}
                          title={
                            t.settingsPage.roles
                              ?.edit || "Edit"
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteRole(role)
                          }
                          className="w-10 h-10 rounded-xl border border-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500/10 transition"
                          title={
                            t.settingsPage.roles
                              ?.delete || "Delete"
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </>
                    )}

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset */}
      <div className="flex justify-stretch sm:justify-end">
        <button
          type="button"
          onClick={handleResetRoles}
          className="w-full sm:w-auto min-h-11 px-4 rounded-xl border border-red-500/20 text-red-500 hover:bg-red-500/10 transition flex items-center justify-center gap-2 text-sm"
        >
          <RotateCcw size={17} />

          {t.settingsPage.roles?.reset ||
            "Reset Roles"}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 min-w-0">
        <p className="text-sm font-semibold text-indigo-500">
          {t.settingsPage.roles?.infoTitle ||
            "About Roles"}
        </p>

        <p className="text-xs text-slate-500 mt-1 leading-relaxed break-words">
          {t.settingsPage.roles?.infoDescription ||
            "System roles are protected. Custom roles can be edited or deleted. Permissions for each role can be configured from the Permissions tab."}
        </p>
      </div>

    </div>
  );
}

export default RolesSettings;