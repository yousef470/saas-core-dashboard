import { useEffect, useState, useContext } from "react";
import { Search } from "lucide-react";
import { PermissionContext } from "../../../context/permission-context";
import { getJobTitles } from "../../../services/jobTitleService";
import useTheme from "../../../hooks/useTheme";

function UsersFilters({
  t,
  searchTerm,
  setSearchTerm,
  roleFilter,
  setRoleFilter,
  jobTitleFilter,
  setJobTitleFilter,
  statusFilter,
  setStatusFilter,
  isOwner,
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

const getRoleLabel = (role) => {
  const normalizedRole = String(role || "").toLowerCase();

  if (normalizedRole === "owner") {
    return t.usersPage?.owner || "Owner";
  }

  if (normalizedRole === "admin") {
    return t.usersPage?.admin || "Admin";
  }

  if (normalizedRole === "editor") {
    return t.usersPage?.editor || "Editor";
  }

  if (normalizedRole === "user") {
    return t.usersPage?.user || "User";
  }

  const dynamicRole = roles?.find(
    (item) => item.id === normalizedRole
  );

  if (!dynamicRole) {
    return role;
  }

  if (
    dynamicRole.name &&
    typeof dynamicRole.name === "object"
  ) {
    return (
      dynamicRole.name[lang] ||
      dynamicRole.name.en ||
      dynamicRole.name.ar ||
      ""
    );
  }

  return dynamicRole.name || role;
};

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Search */}
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-3.5 text-slate-400"
          size={18}
        />

        <input
          placeholder={t.usersPage.search}
          className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap lg:flex-nowrap">
        {/* Role Filter */}
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <option value="All">
            {t.usersPage.allRoles}
          </option>

          {roles
            ?.filter(
              (role) =>
                isOwner || role.id !== "owner"
            )
            .map((role) => (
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
                {getRoleLabel(role.id)}
              </option>
            ))}
        </select>

        {/* Job Title Filter */}
        <select
          value={jobTitleFilter}
          onChange={(e) =>
            setJobTitleFilter(e.target.value)
          }
          className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <option value="All">
            {t.usersPage?.allJobTitles || "All Job Titles"}
          </option>

          {jobTitles.map((jobTitle) => (
            <option
              key={jobTitle.id || jobTitle}
              value={jobTitle.name || jobTitle}
            >
              {jobTitle.name || jobTitle}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <option value="All">
            {t.usersPage.allStatus}
          </option>

          <option value="Active">
            {t.usersPage.active}
          </option>

          <option value="Suspended">
            {t.usersPage.suspended}
          </option>
        </select>
      </div>
    </div>
  );
}

export default UsersFilters;

