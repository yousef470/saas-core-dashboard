import { motion } from "framer-motion";
import useTheme from "../../../hooks/useTheme";

function SecurityChecklistModal({
  securityModal,
  setSecurityModal,
  securityTasks,
}) {
  const { t } = useTheme();

  if (!securityModal) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999] overflow-y-auto p-3 sm:p-4"
      onClick={() => setSecurityModal(false)}
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
        }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-y-auto my-auto rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 sm:p-6 space-y-5 shadow-2xl min-w-0"
      >
        <h2 className="text-lg sm:text-xl font-black break-words">
          {t.settingsPage.securityChecklist}
        </h2>

        <div className="space-y-3">
          {securityTasks.map((task) => (
            <div
              key={task.label}
              className="flex justify-between items-start gap-3 text-sm sm:text-base"
            >
              <span className="min-w-0 break-words">
                {task.label}
              </span>

              {task.done ? (
                <span className="text-emerald-500 shrink-0">✔</span>
              ) : (
                <span className="text-red-500 shrink-0">✖</span>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => setSecurityModal(false)}
          className="w-full h-11 rounded-xl bg-emerald-600 text-white font-bold"
        >
          {t.settingsPage.close}
        </button>
      </motion.div>
    </div>
  );
}

export default SecurityChecklistModal;