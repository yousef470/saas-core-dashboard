import {
  Users as UsersIcon,
  UserCheck,
  UserX,
  DollarSign,
} from "lucide-react";

function UsersStats({ t, employees, totalPayroll }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {/* Total Users */}
      <div className="p-6 rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {t.usersPage.totalUsers}
            </p>

            <h3 className="text-3xl font-semibold mt-2">
              {employees.length}
            </h3>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-slate-200/40 dark:bg-slate-700/30 text-indigo-600 flex items-center justify-center">
            <UsersIcon size={22} />
          </div>
        </div>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-5">
          <span className="px-2 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-600">
            +12% this month
          </span>
        </div>
      </div>

      {/* Active Users */}
      <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {t.usersPage.activeUsers}
            </p>

            <h3 className="text-3xl font-semibold mt-2">
              {employees.filter((u) => u.status === "Active").length}
            </h3>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
            <UserCheck size={22} />
          </div>
        </div>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-5">
          <span className="px-2 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-600">
            +10% this month
          </span>
        </div>
      </div>

      {/* Total Payroll */}
      <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {t.usersPage.totalPayroll}
            </p>

            <h3 className="text-3xl font-semibold mt-2 text-indigo-600 dark:text-indigo-400">
              ${totalPayroll.toLocaleString()}
            </h3>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
            <DollarSign size={22} />
          </div>
        </div>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-5">
          <span className="px-2 py-1 rounded-full text-xs bg-indigo-500/10 text-indigo-600">
            {t.usersPage.activePayroll}
          </span>
        </div>
      </div>

      {/* Suspended Users */}
      <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {t.usersPage.suspendedUsers}
            </p>

            <h3 className="text-3xl font-semibold mt-2">
              {employees.filter((u) => u.status === "Suspended").length}
            </h3>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-600 flex items-center justify-center">
            <UserX size={22} />
          </div>
        </div>

        <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

        <div className="mt-5">
          <span className="px-2 py-1 rounded-full text-xs bg-red-500/10 text-red-600">
            {t.usersPage.noPayrollActive}
          </span>
        </div>
      </div>
    </div>
  );
}

export default UsersStats;