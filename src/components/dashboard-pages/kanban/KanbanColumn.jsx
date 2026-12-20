import { MoreVertical, Layout } from "lucide-react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import KanbanTaskCard from "./KanbanTaskCard";

function KanbanColumn({
  column,
  tasks,
  visibleTaskCount,
  t,
  onEditTask,
  onDeleteTask,
  onLoadMore,
  onAddTask,
  canEditTask,
  canDeleteTask,
  users,
}) {
  const visibleColumnTasks =
    tasks.slice(0, visibleTaskCount);

  const columnTitle =
    column.id === "col-1"
      ? t.kanbanPage.todo
      : column.id === "col-2"
        ? t.kanbanPage.inProgress
        : t.kanbanPage.done;

  const dotClass =
    column.id === "col-1"
      ? "bg-amber-500"
      : column.id === "col-2"
        ? "bg-indigo-500"
        : "bg-emerald-500";

  return (
    <div className="flex flex-col space-y-3 sm:space-y-4 w-[85vw] sm:w-[380px] lg:w-full min-w-0 flex-shrink-0 snap-center px-1">
      <div className="flex items-center justify-between gap-2 px-2 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div
            className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`}
          />

          <h3 className="font-bold text-base sm:text-lg tracking-normal uppercase truncate">
            {columnTitle}
          </h3>

          <span className="shrink-0 px-2 py-0.5 rounded-lg bg-slate-200 dark:bg-white/5 text-[10px] font-black opacity-60">
            {tasks.length}
          </span>
        </div>

        <MoreVertical
          size={18}
          className="text-slate-400 shrink-0"
        />
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`min-h-[400px] sm:min-h-[600px] rounded-2xl sm:rounded-[2rem] border transition-all duration-300 p-2.5 sm:p-3 flex flex-col gap-3 sm:gap-4 min-w-0 ${
              snapshot.isDraggingOver
                ? "bg-indigo-500/5 border-indigo-500/30 ring-4 ring-indigo-500/5"
                : "border-slate-200 dark:border-white/10 bg-white/5 backdrop-blur-sm"
            }`}
          >
            {visibleColumnTasks.map((task, index) => (
              <Draggable
                key={task.id}
                draggableId={task.id}
                index={index}
              >
                {(provided, snapshot) => (
                  <KanbanTaskCard
                    task={task}
                    innerRef={provided.innerRef}
                    draggableProps={provided.draggableProps}
                    dragHandleProps={provided.dragHandleProps}
                    draggableStyle={provided.draggableProps.style}
                    isDragging={snapshot.isDragging}
                    t={t}
                    onEdit={() => onEditTask(task)}
                    onDelete={() => onDeleteTask(task.id)}
                    canEditTask={canEditTask}
                    canDeleteTask={canDeleteTask}
                    users={users}
                  />
                )}
              </Draggable>
            ))}

            {tasks.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-slate-400">
                <Layout size={32} />

                <p className="mt-3 text-sm text-center">
                  {t.kanbanPage.noTasks}
                </p>
              </div>
            )}

            {provided.placeholder}

            {tasks.length > visibleTaskCount && (
              <button
                type="button"
                onClick={() => onLoadMore(column.id)}
                className="w-full py-3 px-2 rounded-xl sm:rounded-2xl border border-indigo-500/20 text-indigo-500 font-semibold text-sm hover:bg-slate-200/40 dark:hover:bg-slate-700/30 transition"
              >
                {t.kanbanPage.loadMore}
              </button>
            )}

            {canEditTask && (
              <button
                type="button"
                onClick={onAddTask}
                className="w-full py-3 px-2 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-xl sm:rounded-2xl text-slate-400 hover:text-indigo-500 hover:border-indigo-500/50 transition-all text-xs font-bold"
              >
                + {t.kanbanPage.newTask}
              </button>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default KanbanColumn;