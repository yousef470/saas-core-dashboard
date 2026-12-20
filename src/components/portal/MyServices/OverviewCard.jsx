import { motion } from "framer-motion";

export default function OverviewCard({ icon, title, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        min-w-0 overflow-hidden
        rounded-3xl
        border border-slate-200
        bg-white
        p-4 sm:p-5
        shadow-sm
        dark:border-slate-800
        dark:bg-slate-900
      "
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="break-words text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <p className="mt-2 break-words text-2xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>

        <div
          className="
            flex h-10 w-10 sm:h-11 sm:w-11 shrink-0
            items-center justify-center
            rounded-2xl
            bg-indigo-100
            text-indigo-600
            dark:bg-indigo-500/10
            dark:text-indigo-400
          "
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
}