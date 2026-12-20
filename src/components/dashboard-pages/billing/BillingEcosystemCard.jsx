import { Users, UserCheck, Activity } from "lucide-react";

function BillingEcosystemCard({
  t,
  crmStats,
  activeStaffOnly,
}) {
  const activeCustomers = crmStats?.activeCustomers ?? 0;
  const totalCustomers = crmStats?.totalCustomers ?? 0;
  const staffCount = activeStaffOnly?.length ?? 0;

  return (
    <div className="min-w-0 p-4 sm:p-6 lg:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-between gap-3 mb-5 sm:mb-6">
        <h2 className="min-w-0 text-base sm:text-lg font-bold tracking-wide text-slate-800 dark:text-slate-100 break-words">
          {t.billingPage.ecosystemSummary}
        </h2>

        <div className="shrink-0 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
          <Users className="w-4 h-4" />
        </div>
      </div>

      <div className="relative space-y-5 sm:space-y-6">
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4">
          <div className="min-w-0 p-3 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 transition-colors hover:border-slate-300 dark:hover:border-slate-700">
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.billingPage.activeCustomers}
              </p>

              <UserCheck className="shrink-0 w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white tracking-tight">
              {activeCustomers}
            </h3>

            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-normal block mt-1">
              {t.billingPage.activeAccounts}
            </span>
          </div>

          <div className="min-w-0 p-3 sm:p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 transition-colors hover:border-indigo-200 dark:hover:border-indigo-800/50">
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 text-xs font-medium text-indigo-600/80 dark:text-indigo-400">
                {t.billingPage.activeStaff}
              </p>

              <div className="shrink-0 w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black mt-2 text-indigo-600 dark:text-indigo-400 tracking-tight">
              {staffCount}
            </h3>

            <span className="text-[11px] text-indigo-500/70 dark:text-indigo-400/60 font-normal block mt-1 break-words">
              {t.billingPage.staffExcludingOwner}
            </span>
          </div>
        </div>

        <div className="flex flex-col min-[400px]:flex-row min-[400px]:items-center justify-between gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
          <div className="min-w-0 text-start">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {t.billingPage.totalEcosystem}
            </p>

            <p className="font-semibold text-sm mt-0.5 text-slate-800 dark:text-slate-200 break-words">
              {totalCustomers}{" "}
              <span className="text-xs font-normal text-slate-500">
                {t.billingPage.totalLeads}
              </span>
            </p>
          </div>

          <div className="min-w-0 text-start min-[400px]:text-end">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {t.billingPage.syncFrequency}
            </p>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              <Activity className="shrink-0 w-3.5 h-3.5 text-emerald-500" />
              <span>{t.billingPage.realtimeDynamic}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingEcosystemCard;