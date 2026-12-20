import KanbanAssigneeSelect from "../KanbanAssigneeSelect";

function AddTaskModal({
  isOpen,
  newTask,
  setNewTask,
  onClose,
  onAdd,
  t,
  employees = [],
  canAssignTasks = false,
  lang,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-3 py-4 sm:px-5">
      <div
        className="
          w-full max-w-md
          max-h-[90dvh]
          overflow-y-auto
          overscroll-contain
          bg-white/90
          dark:bg-slate-900/95
          backdrop-blur-xl
          border border-slate-200
          dark:border-white/10
          shadow-2xl
          shadow-black/20
          rounded-2xl sm:rounded-3xl
          p-4 sm:p-6
        "
      >
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-5">
          {t.kanbanPage.addTask}
        </h2>

        <div className="space-y-3 sm:space-y-4">
          <input
            placeholder={t.kanbanPage.taskTitle}
            value={newTask.title}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                title: e.target.value,
              })
            }
            className="
              w-full min-w-0 h-11
              px-3 sm:px-4
              rounded-xl
              bg-slate-50
              dark:bg-slate-800/50
              border
              border-slate-200
              dark:border-white/10
              focus:border-indigo-500
              focus:ring-2
              focus:ring-indigo-500/20
              outline-none
              transition-all
            "
          />

          <textarea
            placeholder={t.kanbanPage.description}
            value={newTask.desc}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                desc: e.target.value,
              })
            }
            rows={3}
            className="
              w-full min-w-0 p-3 sm:p-4
              rounded-xl
              border
              bg-slate-50
              dark:bg-slate-800/50
              border-slate-200
              dark:border-white/10
              focus:border-indigo-500
              focus:ring-2
              focus:ring-indigo-500/20
              outline-none
              transition-all
              resize-y
            "
          />

          <select
            value={newTask.priority}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                priority: e.target.value,
              })
            }
            className="
              w-full min-w-0 h-11 px-3 sm:px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          >
            <option value="Low">
              {t.kanbanPage.low}
            </option>

            <option value="Medium">
              {t.kanbanPage.medium}
            </option>

            <option value="High">
              {t.kanbanPage.high}
            </option>
          </select>

          <select
            value={newTask.category}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                category: e.target.value,
              })
            }
            className="
              w-full min-w-0 h-11 px-3 sm:px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          >
            <option value="Dev">
              {t.kanbanPage.dev}
            </option>

            <option value="Design">
              {t.kanbanPage.design}
            </option>

            <option value="Analytics">
              {t.kanbanPage.analytics}
            </option>
          </select>

          <select
            value={newTask.columnId}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                columnId: e.target.value,
              })
            }
            className="
              w-full min-w-0 h-11 px-3 sm:px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          >
            <option value="col-1">
              {t.kanbanPage.todo}
            </option>

            <option value="col-2">
              {t.kanbanPage.inProgress}
            </option>

            <option value="col-3">
              {t.kanbanPage.done}
            </option>
          </select>

          <input
            type="date"
            value={newTask.date}
            onChange={(e) =>
              setNewTask({
                ...newTask,
                date: e.target.value,
              })
            }
            className="
              w-full min-w-0 h-11 px-3 sm:px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          />

          {canAssignTasks && (
            <KanbanAssigneeSelect
              value={newTask.assignedTo}
              onChange={(value) =>
                setNewTask({
                  ...newTask,
                  assignedTo: value,
                })
              }
              employees={employees}
              lang={lang}
            />
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-5 sm:mt-6">
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1 min-w-0 h-11
              border border-slate-200
              dark:border-white/10
              hover:bg-slate-100
              dark:hover:bg-white/5
              transition-all
              rounded-xl
            "
          >
            {t.common.cancel}
          </button>

          <button
            type="button"
            onClick={onAdd}
            className="
              flex-1 min-w-0 h-11
              bg-indigo-600 hover:bg-indigo-700
              text-white rounded-xl transition-colors
            "
          >
            {t.kanbanPage.addTask}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModal;