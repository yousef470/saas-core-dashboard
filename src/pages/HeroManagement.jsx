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
    <div className="mx-auto max-w-7xl space-y-10 p-6 md:p-8">

      {/* Header Section */}
      <div className="border-b border-slate-200 pb-5 dark:border-white/10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          {management.title || "Hero Management"}
        </h1>

        <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
          {management.subtitle ||
            "Customize your landing page hero section in real-time."}
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Left / Main Column */}
        <div className="space-y-8 lg:col-span-2">
          <HeroContentCard />
          <HeroButtonsCard />
          <HeroTechStackCard />
          <HeroStatsCard />
        </div>

        {/* Right / Side Column */}
        <div className="space-y-8">
          <HeroImageCard />
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="border-t border-slate-200 pt-6 dark:border-white/10">
        <HeroFooter />
      </div>

    </div>
  );
}