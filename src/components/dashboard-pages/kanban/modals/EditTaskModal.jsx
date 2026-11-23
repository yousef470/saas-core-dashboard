import KanbanAssigneeSelect from "../KanbanAssigneeSelect";

function EditTaskModal({
  task,
  setTask,
  onClose,
  onSave,
  t,
  employees = [],
  canAssignTasks = false,
  lang,
}) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div
        className="
          w-full max-w-md
          max-h-[90vh]
          overflow-y-auto
          bg-white/95
          dark:bg-slate-900/95
          backdrop-blur-xl
          border border-slate-200
          dark:border-white/10
          rounded-3xl
          p-6
          shadow-2xl
          shadow-black/20
        "
      >
        <h2 className="text-xl font-bold mb-5">
          {t.kanbanPage.editTask}
        </h2>

        <div className="space-y-4">
          <input
            value={task.content}
            onChange={(e) =>
              setTask({
                ...task,
                content: e.target.value,
              })
            }
            className="
              w-full h-11 px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          />

          <textarea
            value={task.desc}
            onChange={(e) =>
              setTask({
                ...task,
                desc: e.target.value,
              })
            }
            className="
              w-full p-4 rounded-xl
              border bg-slate-50 dark:bg-slate-800
              border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          />

          <select
            value={task.priority}
            onChange={(e) =>
              setTask({
                ...task,
                priority: e.target.value,
              })
            }
            className="
              w-full h-11 px-4 rounded-xl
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
            value={task.status}
            onChange={(e) =>
              setTask({
                ...task,
                status: e.target.value,
              })
            }
            className="
              w-full h-11 px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          >
            <option value="todo">
              {t.kanbanPage.todo}
            </option>

            <option value="progress">
              {t.kanbanPage.inProgress}
            </option>

            <option value="done">
              {t.kanbanPage.done}
            </option>
          </select>

          <select
            value={task.category}
            onChange={(e) =>
              setTask({
                ...task,
                category: e.target.value,
              })
            }
            className="
              w-full h-11 px-4 rounded-xl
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

          <input
            type="date"
            value={task.date || ""}
            onChange={(e) =>
              setTask({
                ...task,
                date: e.target.value,
              })
            }
            className="
              w-full h-11 px-4 rounded-xl
              bg-slate-50 dark:bg-slate-800
              border border-slate-200 dark:border-white/10
              text-slate-900 dark:text-white
            "
          />

          {canAssignTasks && (
            <KanbanAssigneeSelect
              value={task.assignedTo}
              onChange={(value) =>
                setTask({
                  ...task,
                  assignedTo: value,
                })
              }
              employees={employees}
              lang={lang}
            />
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="
              flex-1 h-11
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
            onClick={onSave}
            className="
              flex-1 h-11
              bg-indigo-600
              text-white
              rounded-xl
            "
          >
            {t.common.save}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTaskModal;