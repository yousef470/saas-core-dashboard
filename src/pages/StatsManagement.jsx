import { useState } from "react";
import useStats from "../hooks/useStats";
import useTheme from "../hooks/useTheme";

import AddStatModal from "../components/landing-customizer/stats/AddStatModal";
import StatsCard from "../components/landing-customizer/stats/StatsCard";

import {
  Plus,
  BarChart3,
  CheckCircle2,
  EyeOff,
} from "lucide-react";

export default function StatsManagement() {
  const { stats } = useStats();
  const { t } = useTheme();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const management = t?.statsManagement || {};

  const totalStats = stats.length;
  const activeStats = stats.filter((stat) => stat.enabled).length;
  const disabledStats = stats.filter((stat) => !stat.enabled).length;

  const handleOpenAdd = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <BarChart3 className="h-5 w-5" />
            </div>

            <h1 className="min-w-0 break-words text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {management.title}
            </h1>
          </div>

          <p className="mt-2 break-words text-sm text-slate-500 dark:text-slate-400">
            {management.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:scale-95 sm:w-auto sm:py-2.5"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{management.addStat}</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {/* Total */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 break-words text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
              {management.total}
            </span>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
              <BarChart3 size={16} />
            </div>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {totalStats}
          </h2>
        </div>

        {/* Active */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 break-words text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
              {management.active}
            </span>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
              <CheckCircle2 size={16} />
            </div>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 sm:text-3xl">
            {activeStats}
          </h2>
        </div>

        {/* Hidden */}
        <div className="col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5 sm:col-span-1 sm:rounded-3xl sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 break-words text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
              {management.hidden}
            </span>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
              <EyeOff size={16} />
            </div>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold text-amber-600 dark:text-amber-400 sm:text-3xl">
            {disabledStats}
          </h2>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatsCard
            key={stat.id}
            stat={stat}
          />
        ))}
      </div>

      {/* Add Modal */}
      <AddStatModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}