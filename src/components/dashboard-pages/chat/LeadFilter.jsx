import { motion } from "framer-motion";

function LeadFilter({
  value,
  onChange,
  t,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -5,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="shrink-0"
    >
      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none cursor-pointer focus:border-indigo-500 transition-colors shadow-sm"
      >
        <option value="All">
          {t.chatPage.filters.all}
        </option>

        <option value="New Lead">
          {t.chatPage.filters.newLead}
        </option>

        <option value="Contacted">
          {t.chatPage.filters.contacted}
        </option>

        <option value="Interested">
          {t.chatPage.filters.interested}
        </option>

        <option value="Customer">
          {t.chatPage.filters.customer}
        </option>

        <option value="Rejected">
          {t.chatPage.filters.rejected}
        </option>
      </select>
    </motion.div>
  );
}

export default LeadFilter;