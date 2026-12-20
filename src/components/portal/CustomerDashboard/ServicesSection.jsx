import { Briefcase, ArrowRight, ArrowLeft } from "lucide-react";
import {
  EmptyState,
  SectionHeading,
  StatusBadge,
} from "./DashboardUI";

export default function ServicesSection({ services, isArabic }) {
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
        eyebrow={isArabic ? "الخدمات" : "Services"}
        title={isArabic ? "خدماتي" : "My Services"}
        to="/portal/services"
        linkText={isArabic ? "عرض الكل" : "View All"}
        ArrowIcon={ArrowIcon}
      />

      {services.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={28} />}
          message={
            isArabic
              ? "لا توجد خدمات مرتبطة بحسابك حالياً."
              : "No services are currently assigned to your account."
          }
        />
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-2">
          {services.slice(0, 4).map((service) => (
            <div
              key={service.id}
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
                    {service.name}
                  </h3>

                  {service.description && (
                    <p className="mt-1 line-clamp-2 break-words text-sm text-slate-500 dark:text-slate-400">
                      {service.description}
                    </p>
                  )}
                </div>

                <StatusBadge
                  status={service.status}
                  isArabic={isArabic}
                  type="service"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                {service.price !== undefined && service.price !== null && (
                  <span>
                    {isArabic ? "السعر" : "Price"}:{" "}
                    <strong className="font-semibold text-slate-700 dark:text-slate-200">
                      ${service.price}
                    </strong>
                  </span>
                )}

                {service.startDate && (
                  <span className="break-words">
                    {isArabic ? "البداية" : "Start"}: {service.startDate}
                  </span>
                )}

                {service.endDate && (
                  <span className="break-words">
                    {isArabic ? "النهاية" : "End"}: {service.endDate}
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