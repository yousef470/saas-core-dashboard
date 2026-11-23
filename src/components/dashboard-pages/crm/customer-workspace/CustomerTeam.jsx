import { useMemo, useState, useContext } from "react";
import {
  Users,
  UserCheck,
  Headphones,
  Save,
  X,
  ShieldCheck,
  Crown,
  UserPlus,
  CheckCircle2,
} from "lucide-react";

import { PermissionContext } from "../../../../context/permission-context";
import { getRoles } from "../../../../services/roleService";
import { updateCustomerAssignment } from "../../../../services/crmService";

export default function CustomerTeam({
  customer,
  users = [],
  lang,
  currentUser,
}) {
  const isArabic = lang === "ar";

  const { hasPermission } = useContext(PermissionContext);

  const canManageTeam = hasPermission(
    currentUser?.role,
    "crm_workspace",
    "manage",
  );

  const employees = useMemo(() => {
    return users.filter((user) => user?.accountType === "employee");
  }, [users]);

  const supportRoles = useMemo(() => {
    return getRoles().filter((role) => {
      const roleId = String(role?.id || "").toLowerCase();

      return roleId !== "owner" && roleId !== "admin";
    });
  }, []);

  const [primaryEmployeeId, setPrimaryEmployeeId] = useState(
    customer?.primaryEmployeeId || "",
  );

  const [assignedEmployeeIds, setAssignedEmployeeIds] = useState(
    Array.isArray(customer?.assignedEmployeeIds)
      ? customer.assignedEmployeeIds
      : [],
  );

  const [supportRoleId, setSupportRoleId] = useState(
    customer?.supportRoleId || "",
  );

  const [saving, setSaving] = useState(false);

  const getUserName = (employee) => {
    return employee?.name || employee?.fullName || employee?.email || "-";
  };

  const getRoleName = (role) => {
    if (!role) return "-";

    if (role.name && typeof role.name === "object") {
      return role.name[lang] || role.name.en || role.name.ar || "-";
    }

    return role.name || "-";
  };

  const handlePrimaryEmployeeChange = (employeeId) => {
    setPrimaryEmployeeId(employeeId);

    if (!employeeId) {
      return;
    }

    setAssignedEmployeeIds((current) => {
      if (current.includes(employeeId)) {
        return current;
      }

      return [...current, employeeId];
    });
  };

  const handleToggleEmployee = (employeeId) => {
    setAssignedEmployeeIds((current) => {
      if (current.includes(employeeId)) {
        // Primary employee cannot be removed
        // while still selected as primary.
        if (String(employeeId) === String(primaryEmployeeId)) {
          return current;
        }

        return current.filter((id) => String(id) !== String(employeeId));
      }

      return [...current, employeeId];
    });
  };

  const handleRemoveEmployee = (employeeId) => {
    if (String(employeeId) === String(primaryEmployeeId)) {
      return;
    }

    setAssignedEmployeeIds((current) =>
      current.filter((id) => String(id) !== String(employeeId)),
    );
  };

  const handleSave = () => {
    if (!customer?.id || !canManageTeam) {
      return;
    }

    setSaving(true);

    try {
      let finalAssignedEmployeeIds = Array.isArray(assignedEmployeeIds)
        ? [...assignedEmployeeIds]
        : [];

      // Primary employee must always be
      // included in the assigned employees.
      if (
        primaryEmployeeId &&
        !finalAssignedEmployeeIds.includes(primaryEmployeeId)
      ) {
        finalAssignedEmployeeIds.push(primaryEmployeeId);
      }

      const updatedCustomer = updateCustomerAssignment(customer.id, {
        primaryEmployeeId,
        assignedEmployeeIds: finalAssignedEmployeeIds,
        supportRoleId: supportRoleId || "",
      });

      if (!updatedCustomer) {
        return;
      }

      setAssignedEmployeeIds(finalAssignedEmployeeIds);
    } finally {
      setSaving(false);
    }
  };

  const selectedEmployees = employees.filter((employee) =>
    assignedEmployeeIds.some((id) => String(id) === String(employee.id)),
  );

  const primaryEmployee = employees.find(
    (employee) => String(employee.id) === String(primaryEmployeeId),
  );

  const selectedSupportRole = supportRoles.find(
    (role) => String(role.id) === String(supportRoleId),
  );

  const selectClassName = `
    w-full sm:w-56
    h-10
    px-3
    rounded-xl
    border
    border-slate-200
    dark:border-slate-700
    bg-white
    dark:bg-slate-900
    text-slate-900
    dark:text-white
    text-xs
    outline-none
    transition
    focus:ring-2
    focus:ring-indigo-500/20
    focus:border-indigo-500
    disabled:opacity-60
    disabled:cursor-not-allowed
  `;

  return (
    <section
      className="
        w-full
        rounded-2xl sm:rounded-3xl
        border
        border-slate-200/80
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        shadow-sm
        dark:shadow-none
        overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          px-5 sm:px-6
          py-5
          border-b
          border-slate-200/80
          dark:border-slate-800
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-4
        "
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="
              w-11 h-11
              rounded-2xl
              bg-indigo-50
              dark:bg-indigo-500/10
              flex
              items-center
              justify-center
              shrink-0
            "
          >
            <Users
              size={20}
              className="
                text-indigo-600
                dark:text-indigo-400
              "
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2
                className="
                  text-base sm:text-lg
                  font-semibold
                  text-slate-900
                  dark:text-white
                "
              >
                {isArabic ? "فريق العميل" : "Customer Team"}
              </h2>

              <span
                className="
                  inline-flex
                  items-center
                  px-2.5 py-1
                  rounded-lg
                  bg-slate-100
                  dark:bg-slate-800
                  text-[10px]
                  font-semibold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {selectedEmployees.length}{" "}
                {isArabic
                  ? "أعضاء"
                  : selectedEmployees.length === 1
                    ? "member"
                    : "members"}
              </span>
            </div>

            <p
              className="
                mt-1
                text-xs sm:text-sm
                leading-5
                text-slate-500
                dark:text-slate-400
              "
            >
              {isArabic
                ? "إدارة الموظفين ومسار الدعم الخاص بالعميل"
                : "Manage the team and support routing for this customer"}
            </p>
          </div>
        </div>

        {canManageTeam && (
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              min-h-10
              px-4
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              active:bg-indigo-700
              disabled:opacity-50
              disabled:cursor-not-allowed
              text-white
              text-sm
              font-semibold
              shadow-sm
              hover:shadow
              transition-all
              duration-200
              shrink-0
            "
          >
            <Save size={16} />

            {saving
              ? isArabic
                ? "جاري الحفظ..."
                : "Saving..."
              : isArabic
                ? "حفظ التغييرات"
                : "Save Changes"}
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 space-y-7">
        {/* View Only Notice */}
        {!canManageTeam && (
          <div
            className="
              flex
              items-start
              gap-3
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-800
              bg-slate-50
              dark:bg-slate-800/40
              px-4 py-3.5
            "
          >
            <ShieldCheck
              size={18}
              className="
                mt-0.5
                shrink-0
                text-slate-500
                dark:text-slate-400
              "
            />

            <div>
              <p
                className="
                  text-sm
                  font-semibold
                  text-slate-700
                  dark:text-slate-200
                "
              >
                {isArabic ? "وضع العرض فقط" : "View-only access"}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {isArabic
                  ? "يمكنك مشاهدة فريق العميل، لكن تعديل التعيينات يتطلب صلاحية إدارة."
                  : "You can view the customer team, but assignment changes require management permission."}
              </p>
            </div>
          </div>
        )}

        {/* Primary Employee */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <UserCheck size={17} className="text-indigo-500" />

                <h3
                  className="
                    text-sm
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {isArabic ? "الموظف الأساسي" : "Primary Employee"}
                </h3>
              </div>

              <p
                className="
                  mt-1
                  text-xs
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {isArabic
                  ? "المسؤول الرئيسي عن العميل"
                  : "The main employee responsible for this customer"}
              </p>
            </div>

            {primaryEmployee && (
              <span
                className="
                  hidden sm:inline-flex
                  items-center
                  gap-1.5
                  px-2.5 py-1.5
                  rounded-xl
                  bg-indigo-50
                  dark:bg-indigo-500/10
                  text-[11px]
                  font-semibold
                  text-indigo-600
                  dark:text-indigo-400
                "
              >
                <CheckCircle2 size={13} />

                {isArabic ? "محدد" : "Assigned"}
              </span>
            )}
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-200/80
              dark:border-slate-800
              bg-slate-50/70
              dark:bg-slate-800/30
              p-4
            "
          >
            {primaryEmployee ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div
                  className="
                    w-12 h-12
                    rounded-2xl
                    bg-indigo-100
                    dark:bg-indigo-500/15
                    flex
                    items-center
                    justify-center
                    text-sm
                    font-bold
                    text-indigo-600
                    dark:text-indigo-400
                    shrink-0
                  "
                >
                  {getUserName(primaryEmployee).charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="
                      text-sm
                      font-semibold
                      text-slate-900
                      dark:text-white
                      truncate
                    "
                  >
                    {getUserName(primaryEmployee)}
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-slate-500
                      dark:text-slate-400
                      truncate
                    "
                  >
                    {primaryEmployee.email || "-"}
                  </p>
                </div>

                {canManageTeam && (
                  <select
                    value={primaryEmployeeId}
                    onChange={(e) =>
                      handlePrimaryEmployeeChange(e.target.value)
                    }
                    className={selectClassName}
                    aria-label={
                      isArabic
                        ? "اختيار الموظف الأساسي"
                        : "Select primary employee"
                    }
                  >
                    {employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {getUserName(employee)}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div
                  className="
                    w-12 h-12
                    rounded-2xl
                    bg-slate-100
                    dark:bg-slate-800
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <UserPlus
                    size={19}
                    className="
                      text-slate-400
                      dark:text-slate-500
                    "
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="
                      text-sm
                      font-semibold
                      text-slate-700
                      dark:text-slate-200
                    "
                  >
                    {isArabic
                      ? "لم يتم تحديد موظف أساسي"
                      : "No primary employee assigned"}
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-slate-500
                      dark:text-slate-400
                    "
                  >
                    {isArabic
                      ? "حدد موظفًا ليكون المسؤول الرئيسي."
                      : "Assign an employee as the primary contact."}
                  </p>
                </div>

                {canManageTeam && (
                  <select
                    value={primaryEmployeeId}
                    onChange={(e) =>
                      handlePrimaryEmployeeChange(e.target.value)
                    }
                    className={selectClassName}
                    aria-label={
                      isArabic
                        ? "اختيار الموظف الأساسي"
                        : "Select primary employee"
                    }
                  >
                    <option value="">
                      {isArabic ? "اختيار الموظف" : "Select employee"}
                    </option>

                    {employees.map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {getUserName(employee)}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Users size={17} className="text-indigo-500" />

                <h3
                  className="
                    text-sm
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {isArabic ? "فريق العمل" : "Team Members"}
                </h3>
              </div>

              <p
                className="
                  mt-1
                  text-xs
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {isArabic
                  ? "الموظفون الذين يعملون مع هذا العميل"
                  : "Employees working with this customer"}
              </p>
            </div>

            <span
              className="
                shrink-0
                text-xs
                font-medium
                text-slate-400
                dark:text-slate-500
              "
            >
              {assignedEmployeeIds.length}{" "}
              {isArabic
                ? "محدد"
                : assignedEmployeeIds.length === 1
                  ? "assigned"
                  : "assigned"}
            </span>
          </div>

          {employees.length === 0 ? (
            <div
              className="
                rounded-2xl
                border
                border-dashed
                border-slate-300
                dark:border-slate-700
                px-5 py-10
                text-center
              "
            >
              <div
                className="
                  mx-auto
                  w-14 h-14
                  rounded-2xl
                  bg-slate-100
                  dark:bg-slate-800
                  flex
                  items-center
                  justify-center
                  mb-4
                "
              >
                <Users
                  size={22}
                  className="
                    text-slate-400
                    dark:text-slate-500
                  "
                />
              </div>

              <p
                className="
                  text-sm
                  font-semibold
                  text-slate-700
                  dark:text-slate-200
                "
              >
                {isArabic ? "لا يوجد موظفون متاحون" : "No employees available"}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {isArabic
                  ? "أضف موظفين إلى النظام أولًا."
                  : "Add employees to the system first."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {employees.map((employee) => {
                const isSelected = assignedEmployeeIds.some(
                  (id) => String(id) === String(employee.id),
                );

                const isPrimary =
                  String(employee.id) === String(primaryEmployeeId);

                return (
                  <div
                    key={employee.id}
                    className={`
                      rounded-2xl
                      border
                      p-3.5
                      transition-all
                      duration-200

                      ${
                        isSelected
                          ? `
                            border-indigo-200
                            bg-indigo-50/50
                            dark:border-indigo-500/30
                            dark:bg-indigo-500/5
                          `
                          : `
                            border-slate-200/80
                            bg-white
                            hover:bg-slate-50/70
                            dark:border-slate-800
                            dark:bg-slate-900
                            dark:hover:bg-slate-800/40
                          `
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`
                          w-10 h-10
                          rounded-xl
                          flex
                          items-center
                          justify-center
                          text-xs
                          font-bold
                          shrink-0

                          ${
                            isSelected
                              ? `
                                bg-indigo-100
                                dark:bg-indigo-500/15
                                text-indigo-600
                                dark:text-indigo-400
                              `
                              : `
                                bg-slate-100
                                dark:bg-slate-800
                                text-slate-500
                                dark:text-slate-300
                              `
                          }
                        `}
                      >
                        {getUserName(employee).charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 min-w-0 flex-wrap">
                          <p
                            className="
                              text-sm
                              font-semibold
                              text-slate-900
                              dark:text-white
                              truncate
                            "
                          >
                            {getUserName(employee)}
                          </p>

                          {isPrimary && (
                            <span
                              className="
                                inline-flex
                                items-center
                                gap-1
                                px-1.5 py-0.5
                                rounded-md
                                bg-indigo-100
                                dark:bg-indigo-500/10
                                text-indigo-600
                                dark:text-indigo-400
                                text-[9px]
                                font-semibold
                                shrink-0
                              "
                            >
                              <Crown size={10} />

                              {isArabic ? "أساسي" : "Primary"}
                            </span>
                          )}
                        </div>

                        <p
                          className="
                            mt-1
                            text-xs
                            text-slate-500
                            dark:text-slate-400
                            truncate
                          "
                        >
                          {employee.email || "-"}
                        </p>
                      </div>

                      {canManageTeam ? (
                        <button
                          type="button"
                          onClick={() => handleToggleEmployee(employee.id)}
                          disabled={isPrimary}
                          className={`
                            min-h-9
                            px-3
                            rounded-xl
                            text-[11px]
                            font-semibold
                            transition-all
                            duration-200
                            shrink-0
                            disabled:cursor-not-allowed
                            disabled:opacity-50

                            ${
                              isSelected
                                ? `
                                  bg-indigo-600
                                  text-white
                                  hover:bg-indigo-700
                                `
                                : `
                                  bg-slate-100
                                  text-slate-600
                                  hover:bg-slate-200
                                  dark:bg-slate-800
                                  dark:text-slate-300
                                  dark:hover:bg-slate-700
                                `
                            }
                          `}
                        >
                          {isSelected
                            ? isArabic
                              ? "مسند"
                              : "Assigned"
                            : isArabic
                              ? "إضافة"
                              : "Assign"}
                        </button>
                      ) : (
                        <span
                          className={`
                            text-[11px]
                            font-medium
                            shrink-0
                            ${
                              isSelected
                                ? "text-indigo-600 dark:text-indigo-400"
                                : "text-slate-400 dark:text-slate-500"
                            }
                          `}
                        >
                          {isSelected ? (isArabic ? "مسند" : "Assigned") : "-"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Current Team */}
        {selectedEmployees.length > 0 && (
          <div
            className="
              rounded-2xl
              border
              border-slate-200/80
              dark:border-slate-800
              bg-slate-50/60
              dark:bg-slate-800/25
              p-4 sm:p-5
            "
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p
                  className="
                    text-sm
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {isArabic ? "الفريق الحالي" : "Current Team"}
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {isArabic
                    ? "الموظفون المسندون حاليًا للعميل"
                    : "Employees currently assigned to this customer"}
                </p>
              </div>

              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-2.5 py-1.5
                  rounded-xl
                  bg-white
                  dark:bg-slate-900
                  border
                  border-slate-200
                  dark:border-slate-700
                  text-[11px]
                  font-semibold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                <Users size={12} />

                {selectedEmployees.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedEmployees.map((employee) => {
                const isPrimary =
                  String(employee.id) === String(primaryEmployeeId);

                return (
                  <div
                    key={employee.id}
                    className="
                      inline-flex
                      items-center
                      gap-2
                      max-w-full
                      px-2.5 py-2
                      rounded-xl
                      bg-white
                      dark:bg-slate-900
                      border
                      border-slate-200
                      dark:border-slate-700
                      text-xs
                      text-slate-700
                      dark:text-slate-200
                    "
                  >
                    <div
                      className="
                        w-6 h-6
                        rounded-lg
                        bg-indigo-50
                        dark:bg-indigo-500/10
                        flex
                        items-center
                        justify-center
                        text-[9px]
                        font-bold
                        text-indigo-600
                        dark:text-indigo-400
                        shrink-0
                      "
                    >
                      {getUserName(employee).charAt(0).toUpperCase()}
                    </div>

                    <span className="max-w-[140px] truncate">
                      {getUserName(employee)}
                    </span>

                    {isPrimary && (
                      <span
                        className="
                          text-[9px]
                          font-semibold
                          text-indigo-500
                          dark:text-indigo-400
                          shrink-0
                        "
                      >
                        {isArabic ? "أساسي" : "Primary"}
                      </span>
                    )}

                    {canManageTeam && !isPrimary && (
                      <button
                        type="button"
                        onClick={() => handleRemoveEmployee(employee.id)}
                        className="
                          w-6 h-6
                          rounded-lg
                          flex
                          items-center
                          justify-center
                          text-slate-400
                          hover:text-red-500
                          hover:bg-red-50
                          dark:hover:bg-red-500/10
                          transition
                          shrink-0
                        "
                        aria-label={
                          isArabic ? "إزالة الموظف" : "Remove employee"
                        }
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Support Routing */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Headphones size={17} className="text-indigo-500" />

                <h3
                  className="
                    text-sm
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {isArabic ? "الدعم الفني" : "Support Routing"}
                </h3>
              </div>

              <p
                className="
                  mt-1
                  text-xs
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {isArabic
                  ? "تحديد الدور المسؤول عن دعم العميل"
                  : "Choose the role responsible for customer support"}
              </p>
            </div>

            <div
              className="
                hidden sm:flex
                w-10 h-10
                rounded-xl
                bg-slate-100
                dark:bg-slate-800
                items-center
                justify-center
              "
            >
              <Headphones
                size={17}
                className="
                  text-slate-500
                  dark:text-slate-400
                "
              />
            </div>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-200/80
              dark:border-slate-800
              p-4
              sm:p-5
              bg-slate-50/60
              dark:bg-slate-800/25
            "
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="
                    w-11 h-11
                    rounded-xl
                    bg-white
                    dark:bg-slate-900
                    border
                    border-slate-200
                    dark:border-slate-700
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <ShieldCheck size={19} className="text-indigo-500" />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      text-sm
                      font-semibold
                      text-slate-800
                      dark:text-slate-200
                      truncate
                    "
                  >
                    {selectedSupportRole
                      ? getRoleName(selectedSupportRole)
                      : isArabic
                        ? "المالك / المسؤول"
                        : "Owner / Admin"}
                  </p>

                  <p
                    className="
                      mt-1
                      text-xs
                      text-slate-500
                      dark:text-slate-400
                    "
                  >
                    {selectedSupportRole
                      ? isArabic
                        ? "الدور المحدد لمسار الدعم"
                        : "Selected support role"
                      : isArabic
                        ? "مسار الدعم الافتراضي"
                        : "Default support route"}
                  </p>
                </div>
              </div>

              {canManageTeam && (
                <select
                  value={supportRoleId}
                  onChange={(e) => setSupportRoleId(e.target.value)}
                  className={`
                    ${selectClassName}
                    sm:w-full
                    md:w-64
                  `}
                  aria-label={
                    isArabic ? "اختيار دور الدعم" : "Select support role"
                  }
                >
                  <option value="">
                    {isArabic
                      ? "المالك / المسؤول — دعم افتراضي"
                      : "Owner / Admin — Default Support"}
                  </option>

                  {supportRoles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {getRoleName(role)}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div
              className="
                mt-4
                pt-3
                border-t
                border-slate-200/80
                dark:border-slate-800
              "
            >
              <p
                className="
                  text-xs
                  leading-5
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {selectedSupportRole
                  ? isArabic
                    ? `مسار الدعم الحالي: ${getRoleName(selectedSupportRole)}`
                    : `Current support route: ${getRoleName(
                        selectedSupportRole,
                      )}`
                  : isArabic
                    ? "إذا لم يتم تحديد دور، سيتم استخدام المالك أو المسؤول كدعم افتراضي."
                    : "If no support role is selected, Owner or Admin will be used as the default support route."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
