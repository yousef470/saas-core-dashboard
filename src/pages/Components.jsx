import { motion } from "framer-motion";
import {
  Plus,
  Trash2,
  Search,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Loader2,
} from "lucide-react";

function Components() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-5 sm:space-y-6 lg:space-y-8 pb-6 sm:pb-10 min-w-0 w-full"
    >
      {/* Header */}
      <div className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-6 lg:p-8 bg-white dark:bg-slate-900 min-w-0">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black break-words">
          Components Library
        </h1>

        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Reusable UI components used across SaaS Core Pro.
        </p>
      </div>

      {/* Buttons */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Buttons
        </h2>

        <div className="flex flex-wrap gap-2 sm:gap-4">
          <button className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-indigo-600 text-white text-sm sm:text-base">
            Primary
          </button>

          <button className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-white/10 text-sm sm:text-base">
            Secondary
          </button>

          <button className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-red-600 text-white text-sm sm:text-base">
            Danger
          </button>

          <button className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-sm sm:text-base">
            Ghost
          </button>

          <button className="p-2.5 sm:p-3 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <Plus size={18} />
          </button>
        </div>
      </section>

      {/* Inputs */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Inputs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 min-w-0">
          <input
            placeholder="Text Input"
            className="w-full min-w-0 h-11 px-4 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500/30"
          />

          <div className="relative min-w-0">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              placeholder="Search Input"
              className="w-full min-w-0 h-11 pl-10 pr-4 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          <textarea
            rows={4}
            placeholder="Textarea"
            className="w-full min-w-0 md:col-span-2 p-3 sm:p-4 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500/30 resize-y"
          />
        </div>
      </section>

      {/* Badges */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Badges
        </h2>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <span className="px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs sm:text-sm">
            Active
          </span>

          <span className="px-3 py-1.5 rounded-full bg-orange-500 text-white text-xs sm:text-sm">
            Pending
          </span>

          <span className="px-3 py-1.5 rounded-full bg-indigo-500 text-white text-xs sm:text-sm">
            Premium
          </span>

          <span className="px-3 py-1.5 rounded-full bg-red-500 text-white text-xs sm:text-sm">
            Rejected
          </span>
        </div>
      </section>

      {/* Alerts */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Alerts
        </h2>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm sm:text-base min-w-0">
            <CheckCircle size={18} className="shrink-0" />
            <span>Success Alert</span>
          </div>

          <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-sm sm:text-base min-w-0">
            <AlertTriangle size={18} className="shrink-0" />
            <span>Warning Alert</span>
          </div>

          <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm sm:text-base min-w-0">
            <XCircle size={18} className="shrink-0" />
            <span>Error Alert</span>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Cards
        </h2>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          {[1, 2, 3, 4].map((card) => (
            <div
              key={card}
              className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 min-w-0"
            >
              <p className="text-xs sm:text-sm text-slate-500">
                Revenue
              </p>

              <h3 className="text-2xl sm:text-3xl font-black mt-2 break-words">
                $12,450
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Loaders */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Loaders
        </h2>

        <Loader2
          size={36}
          className="animate-spin text-indigo-600"
        />
      </section>

      {/* Empty State */}
      <section className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-5 lg:p-6 bg-white dark:bg-slate-900 min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Empty States
        </h2>

        <div className="text-center py-8 sm:py-12 px-2">
          <Trash2
            size={40}
            className="mx-auto mb-4 text-slate-400 sm:w-12 sm:h-12"
          />

          <h3 className="font-bold text-base sm:text-lg">
            No Data Found
          </h3>

          <p className="text-sm sm:text-base text-slate-500 mt-2">
            Nothing to display yet.
          </p>
        </div>
      </section>
    </motion.div>
  );
}

export default Components;