import { useEffect, useMemo, useState } from "react";

import {
  BriefcaseBusiness,
  CheckCircle2,
  FolderKanban,
  Package,
  TrendingUp,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getCustomerServices } from "../../services/customerServiceService";
import { getCustomerProjects } from "../../services/customerProjectService";

import OverviewCard from "../../components/portal/MyServices/OverviewCard";
import ServicesTabs from "../../components/portal/MyServices/ServicesTabs";
import ServicesList from "../../components/portal/MyServices/ServicesList";
import ProjectsList from "../../components/portal/MyServices/ProjectsList";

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
        (service) => String(service.customerId) === String(customerId),
      );

      const filteredProjects = customerProjects.filter(
        (project) => String(project.customerId) === String(customerId),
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

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, [user, isGuest]);

  const totalServices = services.length;

  const activeServices = useMemo(
    () =>
      services.filter(
        (service) =>
          String(service.status || "").toLowerCase() === "active",
      ).length,
    [services],
  );

  const totalProjects = projects.length;

  const completedProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          String(project.status || "").toLowerCase() === "completed",
      ).length,
    [projects],
  );

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full min-w-0 space-y-5 sm:space-y-6"
    >
      {/* Header */}

      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="
              flex h-11 w-11 sm:h-12 sm:w-12 shrink-0
              items-center justify-center
              rounded-2xl
              bg-indigo-100
              text-indigo-600
              dark:bg-indigo-500/10
              dark:text-indigo-400
            "
          >
            <BriefcaseBusiness size={24} />
          </div>

          <div className="min-w-0">
            <h1 className="break-words text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isArabic ? "خدماتي ومشاريعي" : "My Services"}
            </h1>

            <p className="mt-1 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
              {isArabic
                ? "تابع الخدمات والمشاريع الخاصة بحسابك."
                : "View and track the services and projects assigned to your account."}
            </p>
          </div>
        </div>
      </div>

      {/* Overview */}

      <div className="grid min-w-0 grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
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

      <ServicesTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isArabic={isArabic}
      />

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