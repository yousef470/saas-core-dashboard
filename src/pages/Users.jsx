import { useState, useEffect, useContext } from "react";

import { AuthContext } from "../context/auth-context";
import { PermissionContext } from "../context/permission-context";

import { motion } from "framer-motion";

import useTheme from "../hooks/useTheme";

import { Plus } from "lucide-react";

import toast from "react-hot-toast";

import mockAdminDashboardData from "../data/mockAdminDashboardData";

import UsersHeader from "../components/dashboard-pages/users/UsersHeader";
import UsersStats from "../components/dashboard-pages/users/UsersStats";
import UsersFilters from "../components/dashboard-pages/users/UsersFilters";
import UserCard from "../components/dashboard-pages/users/UserCard";

import AddEmployeeModal from "../components/dashboard-pages/users/modals/AddEmployeeModal";
import EditUserModal from "../components/dashboard-pages/users/modals/EditUserModal";
import SalaryModal from "../components/dashboard-pages/users/modals/SalaryModal";
import DeleteUserModal from "../components/dashboard-pages/users/modals/DeleteUserModal";
import ResetPasswordModal from "../components/dashboard-pages/users/modals/ResetPasswordModal";
import UserDetailsModal from "../components/dashboard-pages/users/modals/UserDetailsModal";

function Users() {
  const { t, lang } = useTheme();

  const {
    users,
    user,
    isGuest,
    addEmployee,
    updateUser,
    deleteUser,
  } = useContext(AuthContext);

  const { hasPermission, roles } = useContext(PermissionContext);

  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  // =========================================================
  // GUEST USERS
  // =========================================================

  const [guestUsers, setGuestUsers] = useState(() =>
    (mockAdminDashboardData.users || []).map((employee) => ({
      ...employee,
    }))
  );

  const directorySourceUsers = isGuestAdmin
    ? [
        ...(user ? [user] : []),
        ...guestUsers.filter(
          (employee) => employee.id !== user?.id
        ),
      ]
    : users || [];

  // =========================================================
  // FILTERS & PAGINATION
  // =========================================================

  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [jobTitleFilter, setJobTitleFilter] = useState("All");

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [resetPasswordUser, setResetPasswordUser] = useState(null);
  const [newPassword, setNewPassword] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [addEmployeeMode, setAddEmployeeMode] = useState("new");

  const [selectedNormalAccount, setSelectedNormalAccount] =
    useState(null);

  const [editingUser, setEditingUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [salaryUser, setSalaryUser] = useState(null);

  const [salaryData, setSalaryData] = useState({
    baseSalary: 0,
    allowances: 0,
    deductions: 0,
  });

  const [menuDirection, setMenuDirection] = useState("down");

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "User",
    jobTitle: "Other",
    status: "Active",
    phone: "",
    baseSalary: 0,
    allowances: 0,
    deductions: 0,
  });

  const [existingEmployeeData, setExistingEmployeeData] = useState({
    role: "User",
    jobTitle: "Other",
    status: "Active",
    phone: "",
    baseSalary: 0,
    allowances: 0,
    deductions: 0,
  });

  // =========================================================
  // FILTER HANDLERS
  // =========================================================

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleRoleFilterChange = (value) => {
    setRoleFilter(value);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleJobTitleFilterChange = (value) => {
    setJobTitleFilter(value);
    setCurrentPage(1);
  };

  // =========================================================
  // LABELS
  // =========================================================

  const roleLabel = (role) => {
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

    const dynamicRole = roles.find(
      (item) => item.id === normalizedRole
    );

    if (!dynamicRole) {
      return role;
    }

    if (typeof dynamicRole.name === "object") {
      return (
        dynamicRole.name?.[lang] ||
        dynamicRole.name?.en ||
        dynamicRole.name?.ar ||
        role
      );
    }

    return dynamicRole.name || role;
  };

  const statusLabel = {
    Active: t.usersPage?.active || "Active",
    Suspended: t.usersPage?.suspended || "Suspended",
  };

  const isRTL = document.documentElement.dir === "rtl";

  // =========================================================
  // PERMISSIONS
  // =========================================================

  const canViewUsers = hasPermission(
    user?.role,
    "users",
    "view"
  );

  const canCreateUsers = hasPermission(
    user?.role,
    "users",
    "create"
  );

  const canEditUsers = hasPermission(
    user?.role,
    "users",
    "edit"
  );

  const canDeleteUsers = hasPermission(
    user?.role,
    "users",
    "delete"
  );

  const canManageUsers = hasPermission(
    user?.role,
    "users",
    "manage"
  );

  // =========================================================
  // REAL USERS STORAGE
  // =========================================================

  useEffect(() => {
    if (isGuestAdmin) return;

    if (users && users.length > 0) {
      localStorage.setItem(
        "saas_users",
        JSON.stringify(users)
      );
    }
  }, [users, isGuestAdmin]);

  // =========================================================
  // CLOSE MENU
  // =========================================================

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenu(null);
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener(
        "click",
        handleClickOutside
      );
    };
  }, []);

  // =========================================================
  // USERS CLASSIFICATION
  // =========================================================

  const employees = directorySourceUsers.filter(
    (u) => u.accountType === "employee"
  );

  const ownerUsers = directorySourceUsers.filter(
    (u) =>
      u.accountType === "owner" ||
      u.role === "Owner" ||
      u.role === "owner"
  );

  const normalUsers = directorySourceUsers.filter(
    (u) => u.accountType === "normal"
  );

  const directoryUsers = [...ownerUsers, ...employees];

  const isOwner =
    user?.role === "Owner" ||
    user?.role === "owner" ||
    user?.accountType === "owner";

  // =========================================================
  // PAYROLL
  // =========================================================

  const totalPayroll = employees.reduce((acc, curr) => {
    if (curr.status === "Active") {
      const base = Number(curr.baseSalary || 0);
      const allow = Number(curr.allowances || 0);
      const deduct = Number(curr.deductions || 0);

      return acc + (base + allow - deduct);
    }

    return acc;
  }, 0);

  // =========================================================
  // FILTERED USERS
  // =========================================================

  const filteredUsers = directoryUsers.filter((u) => {
    const normalizedSearch = searchTerm.toLowerCase().trim();

    const searchMatch =
      String(u.name || "")
        .toLowerCase()
        .includes(normalizedSearch) ||
      String(u.email || "")
        .toLowerCase()
        .includes(normalizedSearch);

    const normalizedUserRole = String(
      u.role || ""
    ).toLowerCase();

    const normalizedRoleFilter = String(
      roleFilter || ""
    ).toLowerCase();

    const roleMatch =
      roleFilter === "All" ||
      normalizedUserRole === normalizedRoleFilter ||
      (roleFilter === "Owner" &&
        (normalizedUserRole === "owner" ||
          u.accountType === "owner"));

    const statusMatch =
      statusFilter === "All" ||
      u.status === statusFilter;

    const jobTitleMatch =
      jobTitleFilter === "All" ||
      u.jobTitle === jobTitleFilter;

    return (
      searchMatch &&
      roleMatch &&
      statusMatch &&
      jobTitleMatch
    );
  });

  // =========================================================
  // PAGINATION
  // =========================================================

  const usersPerPage = 8;

  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const currentUsers = filteredUsers.slice(
    (safeCurrentPage - 1) * usersPerPage,
    safeCurrentPage * usersPerPage
  );

  // =========================================================
  // VALIDATION
  // =========================================================

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // =========================================================
  // ADD USER
  // =========================================================

  const handleAddUser = () => {
    if (!canCreateUsers) {
      toast.error(
        "You do not have permission to create employees"
      );
      return;
    }

    if (
      newUser.role === "Owner" &&
      user.role !== "Owner" &&
      user.role !== "owner"
    ) {
      toast.error(
        "Only Owner can create an Owner account"
      );
      return;
    }

    if (!newUser.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (!isValidEmail(newUser.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (!newUser.password || newUser.password.length < 6) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    if (!newUser.jobTitle) {
      toast.error("Job title is required");
      return;
    }

    const employeeData = {
      ...newUser,
      id: `guest-employee-${Date.now()}`,
      accountType:
        newUser.role === "Owner" ||
        newUser.role === "owner"
          ? "owner"
          : "employee",
      baseSalary: Number(newUser.baseSalary) || 0,
      allowances: Number(newUser.allowances) || 0,
      deductions: Number(newUser.deductions) || 0,
      createdAt: new Date().toISOString(),
      activityLog: [],
      permissions: {},
    };

    if (isGuestAdmin) {
      setGuestUsers((prev) => [
        ...prev,
        employeeData,
      ]);
    } else {
      const result = addEmployee({
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        role: newUser.role,
        jobTitle: newUser.jobTitle,
        status: newUser.status,
        phone: newUser.phone,
        baseSalary: newUser.baseSalary,
        allowances: newUser.allowances,
        deductions: newUser.deductions,
      });

      if (!result.success) {
        toast.error(result.message);
        return;
      }
    }

    toast.success("Employee added successfully");

    setShowAddModal(false);

    setNewUser({
      name: "",
      email: "",
      password: "",
      role: "User",
      jobTitle: "Other",
      status: "Active",
      phone: "",
      baseSalary: 0,
      allowances: 0,
      deductions: 0,
    });
  };

  // =========================================================
  // ASSIGN EXISTING NORMAL ACCOUNT AS EMPLOYEE
  // =========================================================

  const handleAssignExistingAccount = () => {
    if (!canCreateUsers) {
      toast.error(
        "You do not have permission to create employees"
      );
      return;
    }

    if (
      existingEmployeeData.role === "Owner" &&
      user.role !== "Owner" &&
      user.role !== "owner"
    ) {
      toast.error(
        "Only Owner can assign an Owner account"
      );
      return;
    }

    if (!selectedNormalAccount) {
      toast.error("Please select an account");
      return;
    }

    if (!existingEmployeeData.jobTitle) {
      toast.error("Job title is required");
      return;
    }

    const updatedData = {
      accountType:
        existingEmployeeData.role === "Owner" ||
        existingEmployeeData.role === "owner"
          ? "owner"
          : "employee",

      role: existingEmployeeData.role,
      jobTitle: existingEmployeeData.jobTitle,
      status: existingEmployeeData.status,
      phone: existingEmployeeData.phone,
      baseSalary:
        Number(existingEmployeeData.baseSalary) || 0,
      allowances:
        Number(existingEmployeeData.allowances) || 0,
      deductions:
        Number(existingEmployeeData.deductions) || 0,

      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Employee Assigned",
          description: `Existing account assigned as ${existingEmployeeData.jobTitle}`,
          createdAt: new Date().toISOString(),
        },
        ...(selectedNormalAccount.activityLog || []),
      ],
    };

    let result;

    if (isGuestAdmin) {
      setGuestUsers((prev) =>
        prev.map((employee) =>
          employee.id === selectedNormalAccount.id
            ? { ...employee, ...updatedData }
            : employee
        )
      );

      result = true;
    } else {
      result = updateUser(
        selectedNormalAccount.id,
        updatedData
      );
    }

    if (!result) {
      toast.error("Failed to assign account");
      return;
    }

    toast.success(
      "Existing account assigned as employee"
    );

    setShowAddModal(false);
    setSelectedNormalAccount(null);
    setAddEmployeeMode("new");

    setExistingEmployeeData({
      role: "User",
      jobTitle: "Other",
      status: "Active",
      phone: "",
      baseSalary: 0,
      allowances: 0,
      deductions: 0,
    });
  };

  // =========================================================
  // EDIT USER
  // =========================================================

  const handleEditUser = () => {
    if (!canEditUsers) {
      toast.error(
        "You do not have permission to edit users"
      );
      return;
    }

    if (
      editingUser.role === "Owner" ||
      editingUser.role === "owner" ||
      editingUser.accountType === "owner"
    ) {
      toast.error(
        "Owner account cannot be modified"
      );
      return;
    }

    if (!editingUser.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (!isValidEmail(editingUser.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (isGuestAdmin) {
      setGuestUsers((prev) =>
        prev.map((employee) =>
          employee.id === editingUser.id
            ? { ...editingUser }
            : employee
        )
      );
    } else {
      updateUser(editingUser.id, editingUser);
    }

    toast.success("User updated successfully");
    setEditingUser(null);
  };

  // =========================================================
  // UPDATE SALARY
  // =========================================================

  const handleUpdateSalary = () => {
    if (!canManageUsers) {
      toast.error(
        "You do not have permission to manage users"
      );
      return;
    }

    const updatedData = {
      baseSalary: Number(salaryData.baseSalary),
      allowances: Number(salaryData.allowances),
      deductions: Number(salaryData.deductions),

      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Financials Updated",
          description: `Salary updated: Base=${salaryData.baseSalary}, Allowances=${salaryData.allowances}, Deductions=${salaryData.deductions}`,
          createdAt: new Date().toISOString(),
        },
        ...(salaryUser.activityLog || []),
      ],
    };

    if (isGuestAdmin) {
      setGuestUsers((prev) =>
        prev.map((employee) =>
          employee.id === salaryUser.id
            ? { ...employee, ...updatedData }
            : employee
        )
      );
    } else {
      updateUser(salaryUser.id, updatedData);
    }

    toast.success(
      "Financial records updated successfully"
    );

    setSalaryUser(null);
  };

  // =========================================================
  // DELETE USER
  // =========================================================

  const handleDeleteUser = () => {
    if (!canDeleteUsers) {
      toast.error(
        "You do not have permission to delete users"
      );
      return;
    }

    if (!userToDelete) {
      return;
    }

    if (
      (userToDelete.role === "Owner" ||
        userToDelete.role === "owner" ||
        userToDelete.accountType === "owner") &&
      user.role !== "Owner" &&
      user.role !== "owner"
    ) {
      toast.error("Only Owner can delete Owner");
      return;
    }

    if (userToDelete.id === user.id) {
      toast.error(
        "You cannot delete your own account"
      );
      return;
    }

    if (isGuestAdmin) {
      setGuestUsers((prev) =>
        prev.filter(
          (employee) => employee.id !== userToDelete.id
        )
      );
    } else {
      const result = deleteUser(userToDelete.id);

      if (!result.success) {
        toast.error(result.message);
        return;
      }
    }

    toast.success("User deleted successfully");
    setUserToDelete(null);
  };

  // =========================================================
  // MENU
  // =========================================================

  const handleMenuToggle = (e, userId) => {
    e.stopPropagation();

    if (openMenu === userId) {
      setOpenMenu(null);
      return;
    }

    const buttonRect =
      e.currentTarget.getBoundingClientRect();

    const spaceBelow =
      window.innerHeight - buttonRect.bottom;

    if (spaceBelow < 220) {
      setMenuDirection("up");
    } else {
      setMenuDirection("down");
    }

    setOpenMenu(userId);
  };

  const handleCloseMenu = () => {
    setOpenMenu(null);
  };

  // =========================================================
  // RESET PASSWORD
  // =========================================================

  const handleResetPassword = () => {
    if (!canManageUsers) {
      toast.error(
        "You do not have permission to manage users"
      );
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      toast.error(
        "Password must be at least 6 characters"
      );
      return;
    }

    const updatedData = {
      password: newPassword,

      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Password Reset",
          description: "Password reset by admin",
          createdAt: new Date().toISOString(),
        },
        ...(resetPasswordUser.activityLog || []),
      ],
    };

    if (isGuestAdmin) {
      setGuestUsers((prev) =>
        prev.map((employee) =>
          employee.id === resetPasswordUser.id
            ? { ...employee, ...updatedData }
            : employee
        )
      );
    } else {
      updateUser(
        resetPasswordUser.id,
        updatedData
      );
    }

    toast.success("Password updated");

    setResetPasswordUser(null);
    setNewPassword("");
  };

  // =========================================================
  // ACCESS CHECKS
  // =========================================================

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] px-4 text-center text-slate-500 font-medium">
        Loading user context...
      </div>
    );
  }

  if (!canViewUsers) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] px-4">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-red-500">
            Access Denied
          </h2>

          <p className="text-sm sm:text-base text-slate-500 mt-2">
            You do not have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full min-w-0 p-3 sm:p-4"
    >
      <div className="space-y-5 sm:space-y-6 min-w-0">
        {/* HEADER */}

        <UsersHeader t={t} />

        {/* STATS */}

        <UsersStats
          t={t}
          employees={employees}
          totalPayroll={totalPayroll}
        />

        {/* FILTERS */}

        <UsersFilters
          t={t}
          searchTerm={searchTerm}
          setSearchTerm={handleSearchChange}
          roleFilter={roleFilter}
          setRoleFilter={handleRoleFilterChange}
          statusFilter={statusFilter}
          setStatusFilter={handleStatusFilterChange}
          jobTitleFilter={jobTitleFilter}
          setJobTitleFilter={handleJobTitleFilterChange}
          isOwner={isOwner}
        />

        {/* USERS DIRECTORY */}

        <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center justify-between gap-3 mt-6 sm:mt-8 min-w-0">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-normal break-words">
            {t.usersPage.usersDirectory}
          </h1>

          {canCreateUsers && (
            <button
              onClick={() => setShowAddModal(true)}
              className="flex w-full min-[480px]:w-auto min-h-11 items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-all text-sm sm:text-base"
            >
              <Plus size={18} />
              {t.usersPage.addUser}
            </button>
          )}
        </div>

        {/* USERS GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 min-w-0">
          {currentUsers.length === 0 ? (
            <div className="col-span-full p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                {t.usersPage.noUsers}
              </h3>

              <p className="text-sm sm:text-base text-slate-500 mt-2 break-words">
                {t.usersPage.noUsersSubtitle}
              </p>
            </div>
          ) : (
            currentUsers.map((u) => (
              <UserCard
                key={u.id}
                user={u}
                roleLabel={roleLabel}
                statusLabel={statusLabel}
                isRTL={isRTL}
                openMenu={openMenu}
                menuDirection={menuDirection}
                canEditUsers={canEditUsers}
                canManageUsers={canManageUsers}
                canDeleteUsers={canDeleteUsers}
                t={t}
                onMenuToggle={handleMenuToggle}
                onDetails={(selected) => {
                  setSelectedUser(selected);
                  setOpenMenu(null);
                }}
                onEdit={(selected) => {
                  setEditingUser({ ...selected });
                  setOpenMenu(null);
                }}
                onManageSalary={(selected) => {
                  setSalaryUser(selected);

                  setSalaryData({
                    baseSalary: selected.baseSalary || 0,
                    allowances: selected.allowances || 0,
                    deductions: selected.deductions || 0,
                  });

                  setOpenMenu(null);
                }}
                onResetPassword={(selected) => {
                  setResetPasswordUser(selected);
                  setOpenMenu(null);
                }}
                onDelete={(selected) => {
                  setUserToDelete(selected);
                  setOpenMenu(null);
                }}
                onCloseMenu={handleCloseMenu}
              />
            ))
          )}
        </div>

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mt-6">
            <button
              disabled={safeCurrentPage === 1}
              onClick={() =>
                setCurrentPage((p) => Math.max(1, p - 1))
              }
              className="px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-xl disabled:opacity-30 dark:border-slate-800"
            >
              {t.usersPage.previous}
            </button>

            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {safeCurrentPage} / {totalPages}
            </span>

            <button
              disabled={safeCurrentPage === totalPages}
              onClick={() =>
                setCurrentPage((p) =>
                  Math.min(totalPages, p + 1)
                )
              }
              className="px-3 sm:px-4 py-2 text-sm sm:text-base border rounded-xl disabled:opacity-30 dark:border-slate-800"
            >
              {t.usersPage.next}
            </button>
          </div>
        )}
      </div>

      {/* MODALS */}

      {(showAddModal ||
        editingUser ||
        userToDelete ||
        salaryUser ||
        resetPasswordUser ||
        selectedUser) && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto p-3 sm:p-4 bg-black/50 backdrop-blur-sm">
          <div
            className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-y-auto min-w-0 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xl overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ADD EMPLOYEE */}

            {showAddModal && (
              <AddEmployeeModal
                t={t}
                isOwner={isOwner}
                addEmployeeMode={addEmployeeMode}
                setAddEmployeeMode={setAddEmployeeMode}
                newUser={newUser}
                setNewUser={setNewUser}
                normalUsers={normalUsers}
                selectedNormalAccount={selectedNormalAccount}
                setSelectedNormalAccount={setSelectedNormalAccount}
                existingEmployeeData={existingEmployeeData}
                setExistingEmployeeData={setExistingEmployeeData}
                handleAddUser={handleAddUser}
                handleAssignExistingAccount={
                  handleAssignExistingAccount
                }
                onClose={() => {
                  setShowAddModal(false);
                  setSelectedNormalAccount(null);
                  setAddEmployeeMode("new");
                }}
              />
            )}

            {/* EDIT USER */}

            {editingUser && (
              <EditUserModal
                editingUser={editingUser}
                setEditingUser={setEditingUser}
                handleEditUser={handleEditUser}
                t={t}
              />
            )}

            {/* SALARY */}

            {salaryUser && (
              <SalaryModal
                salaryUser={salaryUser}
                salaryData={salaryData}
                setSalaryData={setSalaryData}
                onClose={() => setSalaryUser(null)}
                onSave={handleUpdateSalary}
                t={t}
              />
            )}

            {/* DELETE USER */}

            {userToDelete && (
              <DeleteUserModal
                userToDelete={userToDelete}
                onClose={() => setUserToDelete(null)}
                onConfirm={handleDeleteUser}
                t={t}
              />
            )}

            {/* RESET PASSWORD */}

            {resetPasswordUser && (
              <ResetPasswordModal
                resetPasswordUser={resetPasswordUser}
                newPassword={newPassword}
                setNewPassword={setNewPassword}
                onClose={() => {
                  setResetPasswordUser(null);
                  setNewPassword("");
                }}
                onSave={handleResetPassword}
                t={t}
              />
            )}

            {/* USER DETAILS */}

            {selectedUser && (
              <UserDetailsModal
                selectedUser={selectedUser}
                roleLabel={roleLabel}
                statusLabel={statusLabel}
                onClose={() => setSelectedUser(null)}
                t={t}
              />
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Users;