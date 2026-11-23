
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
    <div className="p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 relative overflow-hidden group">
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base sm:text-lg font-bold tracking-wide text-slate-800 dark:text-slate-100">
          {t.billingPage.ecosystemSummary}
        </h2>
        
        <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
          <Users className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-6">
        {/* Top 2 Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Active Customers Card */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 transition-colors hover:border-slate-300 dark:hover:border-slate-700">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.billingPage.activeCustomers}
              </p>
              <UserCheck className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white tracking-tight">
              {activeCustomers}
            </h3>

            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-normal block mt-1">
              {t.billingPage.activeAccounts}
            </span>
          </div>

          {/* Active Staff Card */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 transition-colors hover:border-indigo-200 dark:hover:border-indigo-800/50">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-indigo-600/80 dark:text-indigo-400">
                {t.billingPage.activeStaff}
              </p>
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black mt-2 text-indigo-600 dark:text-indigo-400 tracking-tight">
              {staffCount}
            </h3>

            <span className="text-[11px] text-indigo-500/70 dark:text-indigo-400/60 font-normal block mt-1 truncate">
              {t.billingPage.staffExcludingOwner}
            </span>
          </div>
        </div>

        {/* Footer Summary Info */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
          <div className="text-start">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {t.billingPage.totalEcosystem}
            </p>

            <p className="font-semibold text-sm mt-0.5 text-slate-800 dark:text-slate-200">
              {totalCustomers} <span className="text-xs font-normal text-slate-500">{t.billingPage.totalLeads}</span>
            </p>
          </div>

          <div className="text-end">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {t.billingPage.syncFrequency}
            </p>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 justify-end">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t.billingPage.realtimeDynamic}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingEcosystemCard;