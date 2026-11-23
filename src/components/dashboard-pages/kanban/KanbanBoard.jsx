import { DragDropContext } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";

function KanbanBoard({
  data,
  filteredColumns,
  visibleTasks,
  t,
  onDragEnd,
  onEditTask,
  onDeleteTask,
  onLoadMore,
  onAddTask,
  canEditTask,
  canDeleteTask,
  users,
}) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex overflow-x-auto pb-4 lg:grid lg:grid-cols-3 gap-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-white/10">
        {data.columnOrder.map((columnId) => {
          const column = filteredColumns[columnId];

          const tasks = column.taskIds
            .map((taskId) => data.tasks[taskId])
            .filter(Boolean);

          return (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={tasks}
              visibleTaskCount={visibleTasks[column.id]}
              t={t}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              onLoadMore={onLoadMore}
              onAddTask={onAddTask}
              canEditTask={canEditTask}
              canDeleteTask={canDeleteTask}
              users={users}
            />
          );
        })}
      </div>
    </DragDropContext>
  );
}

export default KanbanBoard;