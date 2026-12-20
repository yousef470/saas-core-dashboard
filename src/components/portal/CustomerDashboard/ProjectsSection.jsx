import { FolderKanban, ArrowRight, ArrowLeft } from "lucide-react";
import {
  EmptyState,
  SectionHeading,
  StatusBadge,
} from "./DashboardUI";

export default function ProjectsSection({ projects, isArabic }) {
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      className="
        min-w-0 overflow-hidden
        rounded-[26px]
        bg-[var(--bg-card)]
        p-4 sm:p-6
        shadow-sm
      "
    >
      <SectionHeading
        eyebrow={isArabic ? "المشاريع" : "Projects"}
        title={isArabic ? "مشاريعي" : "My Projects"}
        to="/portal/services"
        linkText={isArabic ? "عرض الكل" : "View All"}
        ArrowIcon={ArrowIcon}
      />

      {projects.length === 0 ? (
        <EmptyState
          icon={<FolderKanban size={28} />}
          message={
            isArabic
              ? "لا توجد مشاريع مرتبطة بحسابك حالياً."
              : "No projects are currently assigned to your account."
          }
        />
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <div
              key={project.id}
              className="
                min-w-0 overflow-hidden
                rounded-2xl
                bg-[var(--bg-main)]
                p-4
                transition
                hover:-translate-y-0.5
              "
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>

                  {project.description && (
                    <p className="mt-1 line-clamp-2 break-words text-sm text-slate-500 dark:text-slate-400">
                      {project.description}
                    </p>
                  )}
                </div>

                <StatusBadge
                  status={project.status}
                  isArabic={isArabic}
                  type="project"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                {project.startDate && (
                  <span className="break-words">
                    {isArabic ? "البداية" : "Start"}: {project.startDate}
                  </span>
                )}

                {project.endDate && (
                  <span className="break-words">
                    {isArabic ? "النهاية" : "End"}: {project.endDate}
                  </span>
                )}

                {project.budget !== undefined && project.budget !== null && (
                  <span>
                    {isArabic ? "الميزانية" : "Budget"}:{" "}
                    <strong className="font-semibold text-slate-700 dark:text-slate-200">
                      ${project.budget}
                    </strong>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}