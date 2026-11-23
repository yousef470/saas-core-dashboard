import { TrendingUp, TrendingDown } from "lucide-react";
import Avatar from "../../../ui/Avatar";

function UserDetailsModal({
  selectedUser,
  roleLabel,
  statusLabel,
  onClose,
  t,
}) {
  if (!selectedUser) return null;

  const baseSalary = Number(selectedUser.baseSalary || 0);
  const allowances = Number(selectedUser.allowances || 0);
  const deductions = Number(selectedUser.deductions || 0);

  const netTakeHome = baseSalary + allowances - deductions;

  return (
    <>
      <h2 className="text-xl font-bold mb-4">
        {t.usersPage.userDetails}
      </h2>

      <div className="space-y-4">
        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl">
          <Avatar
            src={selectedUser.avatar}
            name={selectedUser.name}
            size={44}
          />

          <div>
            <p className="font-semibold">
              {selectedUser.name}
            </p>

            <p className="text-xs text-slate-500">
              {selectedUser.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-xs text-slate-400">
              {t.usersPage.role}
            </p>

            <p className="font-medium text-sm mt-0.5">
              {roleLabel[selectedUser.role] || selectedUser.role}
            </p>
          </div>

          <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-xs text-slate-400">
              {t.usersPage.status}
            </p>

            <p className="font-medium text-sm mt-0.5">
              {statusLabel[selectedUser.status] ||
                selectedUser.status}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 col-span-2">
            <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl">
              <p className="text-xs text-slate-400">
                {t.usersPage.jobTitle || "Job Title"}
              </p>

              <p className="font-medium text-sm mt-0.5">
                {selectedUser.jobTitle || "Other"}
              </p>
            </div>

            <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-2xl">
              <p className="text-xs text-slate-400">
                {t.usersPage.phone || "Phone"}
              </p>

              <p className="font-medium text-sm mt-0.5">
                {selectedUser.phone || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* FINANCIAL STATEMENT */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 space-y-2">
          <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">
            {t.usersPage.financialStatement}
          </p>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">
              {t.usersPage.baseSalary}
            </span>

            <span className="font-medium">
              ${baseSalary}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500 flex items-center gap-1">
              <TrendingUp
                size={14}
                className="text-emerald-500"
              />

              {t.usersPage.allowances}
            </span>

            <span className="font-medium text-emerald-600">
              +${allowances}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500 flex items-center gap-1">
              <TrendingDown
                size={14}
                className="text-red-500"
              />

              {t.usersPage.deductions}
            </span>

            <span className="font-medium text-red-500">
              -${deductions}
            </span>
          </div>

          <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />

          <div className="flex justify-between text-sm font-bold">
            <span className="text-slate-700 dark:text-slate-300">
              {t.usersPage.netTakeHome}
            </span>

            <span className="text-indigo-600 dark:text-indigo-400">
              ${netTakeHome}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full mt-5 h-11 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
      >
        {t.usersPage.close}
      </button>
    </>
  );
}

export default UserDetailsModal;