import { MoreVertical } from "lucide-react";
import Avatar from "../../ui/Avatar";

function UserCard({
  user,
  roleLabel,
  statusLabel,
  isRTL,
  openMenu,
  menuDirection,
  canEditUsers,
  canManageUsers,
  canDeleteUsers,
  t,
  onMenuToggle,
  onDetails,
  onEdit,
  onManageSalary,
  onResetPassword,
  onDelete,
}) {
  const netSalary =
    (user.baseSalary || 0) +
    (user.allowances || 0) -
    (user.deductions || 0);

  return (
    <div
      className={`group relative p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${
        openMenu === user.id ? "z-[40]" : "z-10 hover:z-[30]"
      }`}
    >
      <div className="absolute top-0 right-0 w-24 h-24 zinc rounded-full blur-2xl" />

      {/* User Header */}
      <div className="flex items-center gap-4">
        <Avatar src={user.avatar} name={user.name} size={64} />

        <div>
          <h3 className="font-semibold text-lg">{user.name}</h3>
          <p className="text-sm text-slate-500 mt-1">{user.email}</p>
        </div>
      </div>

      {/* Role / Status / Salary */}
      <div className="mt-4 flex flex-wrap gap-2 items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-4">
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-slate-200/40 dark:bg-slate-700/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
            {roleLabel(user.role)}
          </span>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              user.status === "Active"
                ? "bg-emerald-500/10 text-emerald-600"
                : "bg-red-500/10 text-red-600"
            }`}
          >
            {statusLabel[user.status] || user.status}
          </span>
        </div>

        {/* Net Salary */}
        <div className="text-right">
          <span className="text-[11px] block text-slate-400 uppercase tracking-wider">
            Net Salary
          </span>

          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
            ${netSalary}
          </span>
        </div>
      </div>

      {/* Actions */}
<div
  className="mt-4 flex items-center justify-end relative"
  data-user-action-menu
>
        <button
          onClick={(e) => onMenuToggle(e, user.id)}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <MoreVertical size={18} />
        </button>

        {openMenu === user.id && (
          <div
            className={`absolute ${
              isRTL ? "left-0" : "right-0"
            } ${
              menuDirection === "up"
                ? "bottom-full mb-2"
                : "top-full mt-2"
            } z-[100] w-48 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden`}
          >
            {/* Details */}
            <button
              onClick={() => onDetails(user)}
              className="w-full text-left px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm"
            >
              {t.usersPage.details}
            </button>

            {/* Edit */}
            {canEditUsers && (
              <button
                onClick={() => onEdit(user)}
                className="w-full text-left px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm"
              >
                {t.usersPage.editInfo}
              </button>
            )}

            {/* Manage Salary */}
            {canManageUsers && (
              <button
                onClick={() => onManageSalary(user)}
                className="w-full text-left px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-indigo-600 dark:text-indigo-400 transition font-medium text-sm"
              >
                {t.usersPage.manageSalary}
              </button>
            )}

            {/* Reset Password */}
            {canManageUsers && (
              <button
                onClick={() => onResetPassword(user)}
                className="w-full text-left px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm"
              >
                {t.usersPage.resetPassword}
              </button>
            )}

            {/* Delete */}
            {canDeleteUsers && (
              <button
                onClick={() => onDelete(user)}
                className="w-full text-left px-4 py-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition text-sm"
              >
                {t.usersPage.delete}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserCard;