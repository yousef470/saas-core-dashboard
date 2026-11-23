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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <BarChart3 className="h-5 w-5" />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {management.title}
            </h1>
          </div>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {management.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:scale-95"
        >
          <Plus className="h-4 w-4" />

          <span>{management.addStat}</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Total */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {management.total}
            </span>

            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
              <BarChart3 size={16} />
            </div>
          </div>

          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {totalStats}
          </h2>
        </div>

        {/* Active */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {management.active}
            </span>

            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
              <CheckCircle2 size={16} />
            </div>
          </div>

          <h2 className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {activeStats}
          </h2>
        </div>

        {/* Hidden */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {management.hidden}
            </span>

            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
              <EyeOff size={16} />
            </div>
          </div>

          <h2 className="mt-2 text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {disabledStats}
          </h2>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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

