import { useContext, useEffect, useState } from "react";

import { PermissionContext } from "../../../../context/permission-context";
import { getJobTitles } from "../../../../services/jobTitleService";

import useTheme from "../../../../hooks/useTheme";

function EditUserModal({
  editingUser,
  setEditingUser,
  handleEditUser,
  t,
}) {
  const { roles } = useContext(PermissionContext);
  const { lang } = useTheme();

  const [jobTitles, setJobTitles] = useState(() => getJobTitles());

  useEffect(() => {
    const handleJobTitlesUpdate = () => {
      setJobTitles(getJobTitles());
    };

    window.addEventListener("jobTitlesUpdated", handleJobTitlesUpdate);

    return () => {
      window.removeEventListener("jobTitlesUpdated", handleJobTitlesUpdate);
    };
  }, []);

  if (!editingUser) return null;

  const inputClass =
    "w-full min-w-0 h-12 px-3 sm:px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm sm:text-base focus:outline-none focus:border-indigo-500";

  return (
    <>
      <h2 className="text-lg sm:text-xl font-bold mb-4 break-words">
        {t.usersPage.editUser}
      </h2>

      <input
        placeholder={t.usersPage.name}
        className={inputClass}
        value={editingUser.name}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder={t.usersPage.email}
        className={inputClass}
        value={editingUser.email}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            email: e.target.value,
          })
        }
      />

      <select
        value={editingUser.jobTitle || "Other"}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            jobTitle: e.target.value,
          })
        }
        className={inputClass}
      >
        {jobTitles.map((title) => (
          <option key={title} value={title}>
            {title}
          </option>
        ))}
      </select>

      <input
        placeholder={t.usersPage.phone || "Phone"}
        value={editingUser.phone || ""}
        className={inputClass}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            phone: e.target.value,
          })
        }
      />

      <select
        value={editingUser.role}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            role: e.target.value,
          })
        }
        className={inputClass}
      >
        {roles
          .filter((role) => role.id !== "owner")
          .map((role) => {
            const roleName =
              typeof role.name === "object"
                ? role.name?.[lang] ||
                  role.name?.en ||
                  role.name?.ar ||
                  role.id
                : role.name;

            return (
              <option
                key={role.id}
                value={
                  role.id === "admin"
                    ? "Admin"
                    : role.id === "editor"
                      ? "Editor"
                      : role.id === "user"
                        ? "User"
                        : role.id
                }
              >
                {role.id === "admin"
                  ? t.usersPage.admin
                  : role.id === "editor"
                    ? t.usersPage.editor
                    : role.id === "user"
                      ? t.usersPage.user
                      : roleName}
              </option>
            );
          })}
      </select>

      <select
        value={editingUser.status}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            status: e.target.value,
          })
        }
        className={inputClass}
      >
        <option value="Active">{t.usersPage.active}</option>

        <option value="Suspended">{t.usersPage.suspended}</option>
      </select>

      <div className="flex flex-col min-[420px]:flex-row gap-2 sm:gap-3 mt-5">
        <button
          onClick={() => setEditingUser(null)}
          className="w-full min-[420px]:flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
        >
          {t.usersPage.cancel}
        </button>

        <button
          onClick={handleEditUser}
          className="w-full min-[420px]:flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
        >
          {t.usersPage.saveChanges}
        </button>
      </div>
    </>
  );
}

export default EditUserModal;