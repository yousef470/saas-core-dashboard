import { motion } from "framer-motion";
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Clock,
  Wallet,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

function BillingMetrics({
  t,
  revenue = {},
  itemVariants,
  onWithdraw,
}) {
  const subscriptionsRev = revenue.subscriptions || 0;
  const productsRev = revenue.products || 0;
  const payrollExp = revenue.payrollExpenses || 0;
  const pendingBal = revenue.pending || 0;
  const availableBal = revenue.available || 0;

  return (
    <motion.div
      variants={itemVariants}
      className="grid grid-cols-2 gap-3 sm:gap-4 min-w-0"
    >
      {/* Subscription Revenue */}
      <div className="min-w-0 p-3 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-sm transition-all hover:-translate-y-1 duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.billingPage.subscriptionRevenue}
            </p>

            <div className="shrink-0 p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-lg sm:text-2xl font-black mt-3 tracking-tight text-slate-900 dark:text-white break-words">
            ${subscriptionsRev.toLocaleString()}
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{t.billingPage.liveSubs}</span>
        </div>
      </div>

      {/* Products Revenue */}
      <div className="min-w-0 p-3 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-sm transition-all hover:-translate-y-1 duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.billingPage.productsRevenue}
            </p>

            <div className="shrink-0 p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-lg sm:text-2xl font-black mt-3 tracking-tight text-slate-900 dark:text-white break-words">
            ${productsRev.toLocaleString()}
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{t.billingPage.ordersDone}</span>
        </div>
      </div>

      {/* Payroll Expenses */}
      <div className="min-w-0 p-3 sm:p-5 rounded-2xl border border-rose-500/20 bg-rose-500/[0.02] dark:bg-rose-500/[0.04] shadow-sm transition-all hover:-translate-y-1 duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs font-semibold text-rose-600 dark:text-rose-400">
              {t.billingPage.payrollExpenses}
            </p>

            <div className="shrink-0 p-2 rounded-xl bg-rose-500/10 text-rose-500">
              <Users className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-lg sm:text-2xl font-black mt-3 tracking-tight text-rose-600 dark:text-rose-400 break-words">
            -${payrollExp.toLocaleString()}
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-rose-500/80">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
          <span>{t.billingPage.ownerExcluded}</span>
        </div>
      </div>

      {/* Pending Balance */}
      <div className="min-w-0 p-3 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-sm transition-all hover:-translate-y-1 duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.billingPage.pendingBalance}
            </p>

            <div className="shrink-0 p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Clock className="w-4 h-4 animate-spin-slow" />
            </div>
          </div>

          <h3 className="text-lg sm:text-2xl font-black mt-3 tracking-tight text-slate-900 dark:text-white break-words">
            ${pendingBal.toLocaleString()}
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-amber-600 dark:text-amber-400">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
          <span>{t.billingPage.processing}</span>
        </div>
      </div>

      {/* Net Profit */}
      <div className="col-span-2 min-w-0 p-4 sm:p-5 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/10 via-emerald-500/[0.02] to-transparent dark:from-emerald-500/20 dark:via-emerald-500/[0.03] shadow-md shadow-emerald-500/5 flex flex-col justify-between transition-all hover:-translate-y-1 duration-200">
        <div>
          <div className="flex justify-between items-center gap-2">
            <p className="min-w-0 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              {t.billingPage.netProfit}
            </p>

            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight text-emerald-600 dark:text-emerald-400 break-words">
            ${availableBal.toLocaleString()}
          </h3>
        </div>

        <button
          onClick={onWithdraw}
          className="mt-4 w-full min-w-0 h-10 px-3 sm:px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition-all duration-200 shadow-md shadow-emerald-600/20 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5 group"
        >
          <Wallet className="w-3.5 h-3.5 shrink-0" />

          <span className="truncate">
            {t.billingPage.withdrawFunds}
          </span>

          <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
        </button>
      </div>
    </motion.div>
  );
}

export default BillingMetrics;