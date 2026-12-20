import HeroContentCard from "../components/landing-customizer/hero/HeroContentCard";
import HeroButtonsCard from "../components/landing-customizer/hero/HeroButtonsCard";
import HeroTechStackCard from "../components/landing-customizer/hero/HeroTechStackCard";
import HeroImageCard from "../components/landing-customizer/hero/HeroImageCard";
import HeroStatsCard from "../components/landing-customizer/hero/HeroStatsCard";
import HeroFooter from "../components/landing-customizer/hero/HeroFooter";

import useTheme from "../hooks/useTheme.js";

export default function HeroManagement() {
  const { t } = useTheme();

  const management = t?.heroManagement || {};

  return (
    <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 p-4 sm:space-y-8 sm:p-6 md:p-8">

      {/* Header Section */}
      <div className="min-w-0 border-b border-slate-200 pb-5 dark:border-white/10">
        <h1 className="break-words text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
          {management.title || "Hero Management"}
        </h1>

        <p className="mt-2 break-words text-sm text-slate-500 dark:text-slate-400 sm:text-base">
          {management.subtitle ||
            "Customize your landing page hero section in real-time."}
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

        {/* Left / Main Column */}
        <div className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-2">
          <HeroContentCard />
          <HeroButtonsCard />
          <HeroTechStackCard />
          <HeroStatsCard />
        </div>

        {/* Right / Side Column */}
        <div className="min-w-0 space-y-6 sm:space-y-8">
          <HeroImageCard />
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="min-w-0 border-t border-slate-200 pt-5 dark:border-white/10 sm:pt-6">
        <HeroFooter />
      </div>

    </div>
  );
}