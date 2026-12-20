import { motion } from "framer-motion";
import useTheme from "../../../hooks/useTheme";

function ProfileCompletionModal({
  profileModal,
  setProfileModal,
  profileTasks,
}) {
  const { t } = useTheme();

  if (!profileModal) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999] p-3 sm:p-5 overflow-y-auto"
      onClick={() => setProfileModal(false)}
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
        className="w-full max-w-md max-h-[calc(100dvh-24px)] sm:max-h-[calc(100dvh-40px)] overflow-y-auto rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 sm:p-6 space-y-5 shadow-2xl"
      >
        <h2 className="text-lg sm:text-xl font-black break-words">
          {t.settingsPage.profileCompletionTitle}
        </h2>

        <div className="space-y-3">
          {profileTasks.map((task) => (
            <div
              key={task.label}
              className="flex justify-between items-center gap-3 min-w-0"
            >
              <span className="text-sm sm:text-base min-w-0 break-words">
                {task.label}
              </span>

              {task.done ? (
                <span className="shrink-0 text-emerald-500">
                  ✔
                </span>
              ) : (
                <span className="shrink-0 text-red-500">
                  ✖
                </span>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => setProfileModal(false)}
          className="w-full h-11 rounded-xl bg-indigo-600 text-white font-bold"
        >
          {t.settingsPage.close}
        </button>
      </motion.div>
    </div>
  );
}

export default ProfileCompletionModal;