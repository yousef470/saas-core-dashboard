import {
  Calendar,
  Clock,
  Edit,
  Trash2,
} from "lucide-react";

function KanbanTaskCard({
  task,
  innerRef,
  draggableProps,
  dragHandleProps,
  draggableStyle,
  isDragging,
  t,
  onEdit,
  onDelete,
  canEditTask,
  canDeleteTask,
  users = [],
}) {
  const assignedUser = task.assignedTo
    ? users.find(
        (user) =>
          String(user.id) === String(task.assignedTo)
      )
    : null;

  const getUserInitials = (name) => {
    if (!name) return "?";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  };

  const assigneeName =
    assignedUser?.name ||
    t.kanbanPage.unassigned ||
    "Unassigned";

  const assigneeAvatar =
    assignedUser?.avatar ||
    assignedUser?.profileImage ||
    assignedUser?.image ||
    assignedUser?.photoURL ||
    null;

  return (
    <div
      ref={innerRef}
      {...draggableProps}
      {...dragHandleProps}
      className={`group p-5 rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
        isDragging
          ? "shadow-2xl border-indigo-500 ring-2 ring-indigo-500/20 scale-[1.02]"
          : "border-slate-200 dark:border-white/5 hover:border-indigo-500/40 bg-white/5"
      }`}
      style={{
        ...draggableStyle,
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className={`text-[10px] font-black px-2 py-1 rounded-lg tracking-wider ${
            task.category === "Design"
              ? "bg-pink-500/10 text-pink-500"
              : task.category === "Dev"
                ? "bg-slate-200/40 dark:bg-slate-700/30 slate"
                : "bg-emerald-500/10 text-emerald-500"
          }`}
        >
          {task.category}
        </span>

        <span
          className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
            task.status === "todo"
              ? "bg-amber-500/10 text-amber-500"
              : task.status === "progress"
                ? "bg-slate-200/40 dark:bg-slate-700/30 slate"
                : "bg-emerald-500/10 text-emerald-500"
          }`}
        >
          {task.status === "todo"
            ? t.kanbanPage.todo
            : task.status === "progress"
              ? t.kanbanPage.inProgress
              : t.kanbanPage.done}
        </span>

        <div className="flex items-center gap-2">
          <Clock
            size={14}
            className={
              task.priority === "High"
                ? "text-red-500"
                : "text-slate-400"
            }
          />

          {canEditTask && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-1 hover:bg-slate-200/40 dark:hover:bg-slate-700/30 rounded-lg transition-colors"
            >
              <Edit
                size={15}
                className="text-indigo-500"
              />
            </button>
          )}

          {canDeleteTask && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <Trash2
                size={15}
                className="text-red-500"
              />
            </button>
          )}
        </div>
      </div>

      <h4 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:slate transition-colors">
        {task.content}
      </h4>

      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-5">
        {task.desc}
      </p>

      {/* Assignee */}
      <div className="flex items-center gap-3 mb-5">
        {assignedUser ? (
          <>
            {assigneeAvatar ? (
              <img
                src={assigneeAvatar}
                alt={assigneeName}
                className="w-8 h-8 rounded-full border-2 border-slate-900 dark:border-white/10 object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-indigo-500 text-white border-2 border-slate-900 dark:border-white/10 flex items-center justify-center text-[10px] font-bold">
                {getUserInitials(assigneeName)}
              </div>
            )}

            <div className="min-w-0">
              <p className="text-[10px] text-slate-400 font-medium">
                {t.kanbanPage.assignedTo || "Assigned to"}
              </p>

              <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-[180px]">
                {assigneeName}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-300 dark:border-white/10 flex items-center justify-center text-[10px] font-bold text-slate-400">
              ?
            </div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium">
                {t.kanbanPage.assignedTo || "Assigned to"}
              </p>

              <p className="text-xs font-bold text-slate-400">
                {t.kanbanPage.unassigned || "Unassigned"}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-2">
          {assignedUser && assigneeAvatar && (
            <div className="text-[10px] text-slate-400 font-medium">
              {getUserInitials(assigneeName)}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
          <Calendar size={12} />

          {task.date
            ? new Date(task.date).toLocaleDateString()
            : t.kanbanPage.noDate}
        </div>
      </div>
    </div>
  );
}

export default KanbanTaskCard;