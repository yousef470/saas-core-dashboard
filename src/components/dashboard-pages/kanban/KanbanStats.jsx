function KanbanStats({ data, t }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5">
      <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 min-w-0">
        <h3 className="text-xs sm:text-sm text-slate-500">
          {t.kanbanPage.totalTasks}
        </h3>

        <p className="text-3xl sm:text-4xl font-black mt-2 slate">
          {Object.keys(data.tasks).length}
        </p>
      </div>

      <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 min-w-0">
        <h3 className="text-xs sm:text-sm text-slate-500">
          {t.kanbanPage.inProgress}
        </h3>

        <p className="text-3xl sm:text-4xl font-black mt-2 text-amber-500">
          {data.columns["col-2"].taskIds.length}
        </p>
      </div>

      <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 min-w-0">
        <h3 className="text-xs sm:text-sm text-slate-500">
          {t.kanbanPage.done}
        </h3>

        <p className="text-3xl sm:text-4xl font-black mt-2 text-emerald-500">
          {data.columns["col-3"].taskIds.length}
        </p>
      </div>
    </div>
  );
}

export default KanbanStats;