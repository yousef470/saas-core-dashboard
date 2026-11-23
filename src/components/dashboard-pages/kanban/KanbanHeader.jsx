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
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 p-8 bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-500/10 backdrop-blur-xl">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-normal flex items-center gap-3">
            <Layout className="slate" size={32} />

            {t.kanbanPage.welcome.replace(
              "{{name}}",
              user?.name || t.kanbanPage.welcomeFallback
            )}
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-xl">
            {t.kanbanPage.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-auto">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.kanbanPage.searchPlaceholder}
              className="
                pl-10
                pr-4
                py-2
                w-full md:w-64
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
            onClick={onAddTask}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <Plus size={20} />

            <span className="hidden sm:inline">
              {t.kanbanPage.addTask}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default KanbanHeader;