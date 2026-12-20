import { motion } from "framer-motion";

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

function BillingHeader({ t }) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 pb-3 sm:pb-2 border-b border-slate-200/60 dark:border-slate-800/60 min-w-0"
    >
      <div className="min-w-0">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight break-words bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
          {t.billingPage.auditLog}
        </h1>

        <p className="text-xs sm:text-sm mt-1 font-medium text-slate-500 dark:text-slate-400 break-words">
          {t.billingPage.subtitle}
        </p>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold backdrop-blur-md shadow-sm shrink-0">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        {t.billingPage.realtimeDynamic}
      </div>
    </motion.div>
  );
}

export default BillingHeader;