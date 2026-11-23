import { useContext, useEffect, useState } from "react";
import Avatar from "../../../ui/Avatar";
import { PermissionContext } from "../../../../context/permission-context";
import { getJobTitles } from "../../../../services/jobTitleService";
import useTheme from "../../../../hooks/useTheme";

function AddEmployeeModal({
  t,
  isOwner,

  addEmployeeMode,
  setAddEmployeeMode,

  newUser,
  setNewUser,

  normalUsers,
  selectedNormalAccount,
  setSelectedNormalAccount,

  existingEmployeeData,
  setExistingEmployeeData,

  handleAddUser,
  handleAssignExistingAccount,

  onClose,
}) {
    const { roles } = useContext(PermissionContext);
    const { lang } = useTheme();
  const [jobTitles, setJobTitles] = useState(() =>
    getJobTitles()
  );

  useEffect(() => {
    const handleJobTitlesUpdate = () => {
      setJobTitles(getJobTitles());
    };

    window.addEventListener(
      "jobTitlesUpdated",
      handleJobTitlesUpdate
    );

    return () => {
      window.removeEventListener(
        "jobTitlesUpdated",
        handleJobTitlesUpdate
      );
    };
  }, []);


  return (
    <>
      <h2 className="text-lg font-bold mb-4">
        {t.usersPage.addUserTitle}
      </h2>

      {/* METHOD SELECTOR */}
      <div className="grid grid-cols-2 gap-2 mb-5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => {
            setAddEmployeeMode("new");
            setSelectedNormalAccount(null);
          }}
          className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${
            addEmployeeMode === "new"
              ? "bg-white dark:bg-slate-700 shadow text-indigo-600"
              : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          Create New
        </button>

        <button
          type="button"
          onClick={() => {
            setAddEmployeeMode("existing");
            setSelectedNormalAccount(null);
          }}
          className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${
            addEmployeeMode === "existing"
              ? "bg-white dark:bg-slate-700 shadow text-indigo-600"
              : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          Existing Account
        </button>
      </div>

      {/* CREATE NEW EMPLOYEE */}
      {addEmployeeMode === "new" && (
        <>
          <input
            placeholder={t.usersPage.name}
            value={newUser.name}
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            onChange={(e) =>
              setNewUser({
                ...newUser,
                name: e.target.value,
              })
            }
          />

          <input
            placeholder={t.usersPage.email}
            value={newUser.email}
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            onChange={(e) =>
              setNewUser({
                ...newUser,
                email: e.target.value,
              })
            }
          />

          <select
            value={newUser.jobTitle}
            onChange={(e) =>
              setNewUser({
                ...newUser,
                jobTitle: e.target.value,
              })
            }
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          >
            {jobTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>

          <input
            placeholder={t.usersPage.phone || "Phone"}
            value={newUser.phone}
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            onChange={(e) =>
              setNewUser({
                ...newUser,
                phone: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder={t.usersPage.password}
            value={newUser.password}
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            onChange={(e) =>
              setNewUser({
                ...newUser,
                password: e.target.value,
              })
            }
          />

          <select
            value={newUser.role}
            onChange={(e) =>
              setNewUser({
                ...newUser,
                role: e.target.value,
              })
            }
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          >
{roles
  .filter((role) => isOwner || role.id !== "owner")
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
          role.id === "owner"
            ? "Owner"
            : role.id === "admin"
            ? "Admin"
            : role.id === "editor"
            ? "Editor"
            : role.id === "user"
            ? "User"
            : role.id
        }
      >
        {role.id === "owner"
          ? t.usersPage.owner
          : role.id === "admin"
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
            value={newUser.status}
            onChange={(e) =>
              setNewUser({
                ...newUser,
                status: e.target.value,
              })
            }
            className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="Active">{t.usersPage.active}</option>

            <option value="Suspended">
              {t.usersPage.suspended}
            </option>
          </select>

          <div className="flex gap-3 mt-5">
            <button
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
            >
              {t.usersPage.cancel}
            </button>

            <button
              onClick={handleAddUser}
              className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
            >
              {t.usersPage.saveUser}
            </button>
          </div>
        </>
      )}

      {/* ASSIGN EXISTING NORMAL ACCOUNT */}
      {addEmployeeMode === "existing" && (
        <>
          <label className="text-xs font-medium text-slate-500 block mb-2">
            Select Normal Account
          </label>

          <select
            value={selectedNormalAccount?.id || ""}
            onChange={(e) => {
              const selected = normalUsers.find(
                (u) => u.id === e.target.value
              );

              setSelectedNormalAccount(selected || null);

              if (selected) {
                setExistingEmployeeData({
                  role: selected.role || "User",
                  jobTitle: selected.jobTitle || "Other",
                  status: selected.status || "Active",
                  phone: selected.phone || "",
                  baseSalary: selected.baseSalary || 0,
                  allowances: selected.allowances || 0,
                  deductions: selected.deductions || 0,
                });
              }
            }}
            className="w-full h-12 px-4 mb-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="">Choose an account...</option>

            {normalUsers.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} — {account.email}
              </option>
            ))}
          </select>

          {normalUsers.length === 0 && (
            <div className="p-4 mb-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-sm text-amber-600">
              No normal accounts are available.
            </div>
          )}

          {selectedNormalAccount && (
            <>
              <div className="p-4 mb-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={selectedNormalAccount.avatar}
                    name={selectedNormalAccount.name}
                    size={48}
                  />

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {selectedNormalAccount.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {selectedNormalAccount.email}
                    </p>
                  </div>
                </div>
              </div>

              <select
                value={existingEmployeeData.jobTitle}
                onChange={(e) =>
                  setExistingEmployeeData({
                    ...existingEmployeeData,
                    jobTitle: e.target.value,
                  })
                }
                className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
                {jobTitles.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </select>

              <input
                placeholder={t.usersPage.phone || "Phone"}
                value={existingEmployeeData.phone}
                onChange={(e) =>
                  setExistingEmployeeData({
                    ...existingEmployeeData,
                    phone: e.target.value,
                  })
                }
                className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />

              <select
                value={existingEmployeeData.role}
                onChange={(e) =>
                  setExistingEmployeeData({
                    ...existingEmployeeData,
                    role: e.target.value,
                  })
                }
                className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
{roles
  .filter((role) => isOwner || role.id !== "owner")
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
          role.id === "owner"
            ? "Owner"
            : role.id === "admin"
            ? "Admin"
            : role.id === "editor"
            ? "Editor"
            : role.id === "user"
            ? "User"
            : role.id
        }
      >
        {role.id === "owner"
          ? t.usersPage.owner
          : role.id === "admin"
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
                value={existingEmployeeData.status}
                onChange={(e) =>
                  setExistingEmployeeData({
                    ...existingEmployeeData,
                    status: e.target.value,
                  })
                }
                className="w-full h-12 px-4 mb-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Active">
                  {t.usersPage.active}
                </option>

                <option value="Suspended">
                  {t.usersPage.suspended}
                </option>
              </select>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <input
                  type="number"
                  placeholder="Base Salary"
                  value={existingEmployeeData.baseSalary}
                  onChange={(e) =>
                    setExistingEmployeeData({
                      ...existingEmployeeData,
                      baseSalary: e.target.value,
                    })
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />

                <input
                  type="number"
                  placeholder="Allowances"
                  value={existingEmployeeData.allowances}
                  onChange={(e) =>
                    setExistingEmployeeData({
                      ...existingEmployeeData,
                      allowances: e.target.value,
                    })
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />

                <input
                  type="number"
                  placeholder="Deductions"
                  value={existingEmployeeData.deductions}
                  onChange={(e) =>
                    setExistingEmployeeData({
                      ...existingEmployeeData,
                      deductions: e.target.value,
                    })
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          <div className="flex gap-3 mt-5">
            <button
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
            >
              {t.usersPage.cancel}
            </button>

            <button
              onClick={handleAssignExistingAccount}
              disabled={!selectedNormalAccount}
              className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              Assign Employee
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default AddEmployeeModal;