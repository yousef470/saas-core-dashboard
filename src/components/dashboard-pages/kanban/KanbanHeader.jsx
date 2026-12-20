import {
  Plus,
  Layout,
  Search,
} from "lucide-react";

function KanbanHeader({
  user,
  t,
  searchTerm,
  setSearchTerm,
  onAddTask,
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-500/10 backdrop-blur-xl min-w-0">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 min-w-0">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-normal flex items-center gap-2 sm:gap-3 min-w-0">
            <Layout
              className="slate shrink-0"
              size={28}
            />

            <span className="min-w-0 break-words">
              {t.kanbanPage.welcome.replace(
                "{{name}}",
                user?.name || t.kanbanPage.welcomeFallback
              )}
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            {t.kanbanPage.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:min-w-[300px]">
          <div className="relative w-full min-w-0">
            <Search
              className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={18}
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.kanbanPage.searchPlaceholder}
              className="
                pl-10 pr-4
                rtl:pl-4 rtl:pr-10
                py-2.5
                w-full min-w-0
                bg-white
                dark:bg-slate-900
                border
                border-slate-200
                dark:border-white/10
                rounded-xl
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-500/20
                focus:border-indigo-500
              "
            />
          </div>

          <button
            type="button"
            onClick={onAddTask}
            className="flex items-center justify-center gap-2 w-full sm:w-auto shrink-0 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <Plus size={20} />

            <span>
              {t.kanbanPage.addTask}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default KanbanHeader;