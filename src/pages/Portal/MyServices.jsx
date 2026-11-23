import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CheckCircle2,
  CreditCard,
  FolderKanban,
  Package,
  CalendarDays,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getCustomerServices } from "../../services/customerServiceService";
import { getCustomerProjects } from "../../services/customerProjectService";

export default function MyServices() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("services");

  const isArabic = lang === "ar";

  useEffect(() => {
    const customerId = user?.id;

    const loadData = () => {
      if (!customerId) {
        setServices([]);
        setProjects([]);
        return;
      }

      if (isGuest) {
        const portalData = user?.portalData || {};

        setServices(portalData.services || []);
        setProjects(portalData.projects || []);

        return;
      }

      const customerServices = getCustomerServices();
      const customerProjects = getCustomerProjects();

      const filteredServices = customerServices.filter(
        (service) => String(service.customerId) === String(customerId)
      );

      const filteredProjects = customerProjects.filter(
        (project) => String(project.customerId) === String(customerId)
      );

      setServices(filteredServices);
      setProjects(filteredProjects);
    };

    const runLoadData = () => {
      queueMicrotask(loadData);
    };

    runLoadData();

    const handleFocus = () => {
      runLoadData();
    };

    const handleStorage = () => {
      runLoadData();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        runLoadData();
      }
    };

    window.addEventListener("focus", handleFocus);
    window.addEventListener("storage", handleStorage);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [user, isGuest]);

  const totalServices = services.length;

  const activeServices = useMemo(
    () =>
      services.filter(
        (service) =>
          String(service.status || "").toLowerCase() === "active"
      ).length,
    [services]
  );

  const totalProjects = projects.length;

  const completedProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          String(project.status || "").toLowerCase() === "completed"
      ).length,
    [projects]
  );

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {isArabic ? "خدماتي ومشاريعي" : "My Services"}
              </h1>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {isArabic
                  ? "تابع الخدمات والمشاريع الخاصة بحسابك."
                  : "View and track the services and projects assigned to your account."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          icon={<Package size={21} />}
          title={isArabic ? "إجمالي الخدمات" : "Total Services"}
          value={totalServices}
        />

        <OverviewCard
          icon={<CheckCircle2 size={21} />}
          title={isArabic ? "الخدمات النشطة" : "Active Services"}
          value={activeServices}
        />

        <OverviewCard
          icon={<FolderKanban size={21} />}
          title={isArabic ? "إجمالي المشاريع" : "Total Projects"}
          value={totalProjects}
        />

        <OverviewCard
          icon={<TrendingUp size={21} />}
          title={isArabic ? "المشاريع المكتملة" : "Completed Projects"}
          value={completedProjects}
        />
      </div>

      {/* Tabs */}
      <div className="rounded-3xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("services")}
            className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "services"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <Package size={18} />
            {isArabic ? "الخدمات" : "Services"}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "projects"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <FolderKanban size={18} />
            {isArabic ? "المشاريع" : "Projects"}
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === "services" ? (
        <ServicesList
          services={services}
          isArabic={isArabic}
        />
      ) : (
        <ProjectsList
          projects={projects}
          isArabic={isArabic}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Overview Card */
/* -------------------------------------------------------------------------- */

function OverviewCard({ icon, title, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Services */
/* -------------------------------------------------------------------------- */

function ServicesList({ services, isArabic }) {
  if (!services.length) {
    return (
      <EmptyState
        icon={<Package size={30} />}
        title={isArabic ? "لا توجد خدمات" : "No Services"}
        description={
          isArabic
            ? "لا توجد خدمات مرتبطة بحسابك حاليًا."
            : "There are currently no services assigned to your account."
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {services.map((service, index) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <BriefcaseBusiness size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                    {service.name ||
                      (isArabic ? "خدمة بدون اسم" : "Unnamed Service")}
                  </h3>

                  {service.description && (
                    <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {service.description}
                    </p>
                  )}
                </div>
              </div>

              <StatusBadge
                status={service.status}
                isArabic={isArabic}
              />
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DetailItem
                icon={<CreditCard size={17} />}
                label={isArabic ? "السعر" : "Price"}
                value={`$${Number(service.price || 0).toLocaleString()}`}
              />

              <DateItem
                date={service.startDate}
                label={isArabic ? "تاريخ البداية" : "Start Date"}
                isArabic={isArabic}
              />

              <DateItem
                date={service.endDate}
                label={isArabic ? "تاريخ النهاية" : "End Date"}
                isArabic={isArabic}
              />
            </div>

            {/* Notes */}
            {service.notes && (
              <NotesBox
                notes={service.notes}
                isArabic={isArabic}
              />
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Projects */
/* -------------------------------------------------------------------------- */

function ProjectsList({ projects, isArabic }) {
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
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {projects.map((project, index) => {
        const progress = Math.min(
          100,
          Math.max(0, Number(project.progress || 0))
        );

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <FolderKanban size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                      {project.name ||
                        (isArabic ? "مشروع بدون اسم" : "Unnamed Project")}
                    </h3>

                    {project.description && (
                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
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
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {isArabic ? "نسبة الإنجاز" : "Progress"}
                  </span>

                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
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
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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

/* -------------------------------------------------------------------------- */
/* Status Badge */
/* -------------------------------------------------------------------------- */

function StatusBadge({ status, isArabic }) {
  const normalizedStatus = String(status || "").toLowerCase();

  const statusMap = {
    active: {
      en: "Active",
      ar: "نشطة",
      className:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    },
    completed: {
      en: "Completed",
      ar: "مكتمل",
      className:
        "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    },
    pending: {
      en: "Pending",
      ar: "قيد الانتظار",
      className:
        "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    },
    cancelled: {
      en: "Cancelled",
      ar: "ملغى",
      className:
        "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    },
    inactive: {
      en: "Inactive",
      ar: "غير نشطة",
      className:
        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    },
  };

  const current = statusMap[normalizedStatus];

  if (!current) {
    return (
      <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {status || (isArabic ? "غير محدد" : "Unknown")}
      </span>
    );
  }

  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${current.className}`}
    >
      {isArabic ? current.ar : current.en}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Detail Item */
/* -------------------------------------------------------------------------- */

function DetailItem({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        {icon}
        <span>{label}</span>
      </div>

      <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Date Item */
/* -------------------------------------------------------------------------- */

function DateItem({ date, label, isArabic }) {
  if (!date) {
    return null;
  }

  const formattedDate = new Date(date).toLocaleDateString(
    isArabic ? "ar-EG" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <CalendarDays size={17} />
        <span>{label}</span>
      </div>

      <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
        {formattedDate}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Notes */
/* -------------------------------------------------------------------------- */

function NotesBox({ notes, isArabic }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        {isArabic ? "ملاحظات" : "Notes"}
      </p>

      <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-300">
        {notes}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty State */
/* -------------------------------------------------------------------------- */

function EmptyState({ icon, title, description }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}