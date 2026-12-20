function DeleteTaskModal({
  task,
  onClose,
  onDelete,
  t,
}) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-3 py-4 sm:px-4">
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-2xl">
        {/* Header */}
        <div className="mb-4 sm:mb-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.kanbanPage.deleteTitle}
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.kanbanPage.deleteDescription}
          </p>
        </div>

        {/* Task Preview */}
        <div className="rounded-xl sm:rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-3 sm:p-4 min-w-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">
            {t.kanbanPage.taskTitle}
          </p>

          <p className="font-bold text-slate-900 dark:text-white break-words">
            {task.content}
          </p>

          {task.desc && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 break-words">
              {task.desc}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 mt-5 sm:mt-6">
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1 min-w-0
              h-11
              rounded-xl
              border
              border-slate-200
              dark:border-white/10
              text-slate-700
              dark:text-slate-300
              font-semibold
              hover:bg-slate-100
              dark:hover:bg-white/5
              transition-colors
            "
          >
            {t.common.cancel}
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="
              flex-1 min-w-0
              h-11
              rounded-xl
              bg-red-500
              hover:bg-red-600
              text-white
              font-semibold
              shadow-lg
              shadow-red-500/20
              transition-colors
            "
          >
            {t.kanbanPage.confirmDelete}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteTaskModal;