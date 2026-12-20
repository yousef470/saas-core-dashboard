import { motion } from "framer-motion";
import { FolderKanban } from "lucide-react";

import StatusBadge from "./StatusBadge";
import DateItem from "./DateItem";
import NotesBox from "./NotesBox";
import EmptyState from "./EmptyState";

export default function ProjectsList({ projects, isArabic }) {
  if (!projects.length) {
    return (
      <EmptyState
        icon={<FolderKanban size={30} />}
        title={isArabic ? "لا توجد مشاريع" : "No Projects"}
        description={
          isArabic
            ? "لا توجد مشاريع مرتبطة بحسابك حاليًا."
            : "There are currently no projects assigned to your account."
        }
      />
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-2">
      {projects.map((project, index) => {
        const progress = Math.min(
          100,
          Math.max(0, Number(project.progress || 0)),
        );

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="
              min-w-0 overflow-hidden
              rounded-3xl
              border border-slate-200
              bg-white
              p-4 sm:p-6
              shadow-sm
              dark:border-slate-800
              dark:bg-slate-900
            "
          >
            <div className="min-w-0 space-y-5">
              {/* Header */}

              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div
                    className="
                      flex h-10 w-10 sm:h-11 sm:w-11 shrink-0
                      items-center justify-center
                      rounded-2xl
                      bg-indigo-100
                      text-indigo-600
                      dark:bg-indigo-500/10
                      dark:text-indigo-400
                    "
                  >
                    <FolderKanban size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {project.name ||
                        (isArabic ? "مشروع بدون اسم" : "Unnamed Project")}
                    </h3>

                    {project.description && (
                      <p className="mt-1 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>

                <StatusBadge
                  status={project.status}
                  isArabic={isArabic}
                />
              </div>

              {/* Progress */}

              <div className="min-w-0">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {isArabic ? "نسبة الإنجاز" : "Progress"}
                  </span>

                  <span className="shrink-0 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {progress}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-indigo-600"
                  />
                </div>
              </div>

              {/* Dates */}

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                <DateItem
                  date={project.startDate}
                  label={isArabic ? "تاريخ البداية" : "Start Date"}
                  isArabic={isArabic}
                />

                <DateItem
                  date={project.endDate}
                  label={isArabic ? "تاريخ النهاية" : "End Date"}
                  isArabic={isArabic}
                />
              </div>

              {/* Notes */}

              {project.notes && (
                <NotesBox
                  notes={project.notes}
                  isArabic={isArabic}
                />
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}