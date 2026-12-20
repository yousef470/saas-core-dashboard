import {
  Users as UsersIcon,
  UserCheck,
  UserX,
  DollarSign,
} from "lucide-react";

function UsersStats({ t, employees, totalPayroll }) {
  const activeUsers = employees.filter(
    (u) => u.status === "Active",
  ).length;

  const suspendedUsers = employees.filter(
    (u) => u.status === "Suspended",
  ).length;

  const cards = [
    {
      title: t.usersPage.totalUsers,
      value: employees.length,
      icon: UsersIcon,
      iconClass:
        "bg-slate-200/40 dark:bg-slate-700/30 text-indigo-600",
      badge: "+12% this month",
      badgeClass: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: t.usersPage.activeUsers,
      value: activeUsers,
      icon: UserCheck,
      iconClass: "bg-emerald-500/10 text-emerald-600",
      badge: "+10% this month",
      badgeClass: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: t.usersPage.totalPayroll,
      value: `$${totalPayroll.toLocaleString()}`,
      icon: DollarSign,
      iconClass: "bg-indigo-500/10 text-indigo-600",
      badge: t.usersPage.activePayroll,
      badgeClass: "bg-indigo-500/10 text-indigo-600",
      valueClass: "text-indigo-600 dark:text-indigo-400",
    },
    {
      title: t.usersPage.suspendedUsers,
      value: suspendedUsers,
      icon: UserX,
      iconClass: "bg-red-500/10 text-red-600",
      badge: t.usersPage.noPayrollActive,
      badgeClass: "bg-red-500/10 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 w-full min-w-0">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="min-w-0 p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className="flex items-start justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-500 break-words">
                  {card.title}
                </p>

                <h3
                  className={`text-2xl sm:text-3xl font-semibold mt-2 break-words ${
                    card.valueClass || ""
                  }`}
                >
                  {card.value}
                </h3>
              </div>

              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center ${card.iconClass}`}
              >
                <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
            </div>

            <div className="mt-4 h-px bg-slate-200 dark:bg-slate-800" />

            <div className="mt-4 sm:mt-5">
              <span
                className={`inline-block max-w-full px-2 py-1 rounded-full text-[10px] sm:text-xs break-words ${card.badgeClass}`}
              >
                {card.badge}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default UsersStats;