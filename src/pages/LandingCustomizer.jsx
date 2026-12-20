import { useState } from "react";
import {
  LayoutTemplate,
  BarChart3,
  Boxes,
  Images,
  CreditCard,
  MessageSquareQuote,
  CircleHelp,
  Plug,
  MousePointerClick,
  PanelsTopLeft,
  Menu,
  Eye,
  EyeOff,
  Sparkles,
  Construction,
  Layers,
} from "lucide-react";

import useLandingSections from "../hooks/useLandingSections";
import useTheme from "../hooks/useTheme";

import NavbarManagement from "./NavbarManagement";
import HeroManagement from "./HeroManagement";
import StatsManagement from "./StatsManagement";
import FeatureManagement from "./FeatureManagement";
import ShowcaseManagement from "./ShowcaseManagement";
import PricingManager from "./PricingManager";
import TestimonialsManagement from "./TestimonialsManagement";
import FAQManagement from "./FAQManagement";
import IntegrationsManagement from "./IntegrationsManagement";
import CTAManagement from "./CTAManagement";
import FooterManagement from "./FooterManagement";

export default function LandingCustomizer() {
  const { sections: visibility = {}, toggleSection } =
    useLandingSections();

  const { t } = useTheme();

  const [activeSection, setActiveSection] = useState("hero");

  const management = t?.landingCustomizer || {};
  const sectionNames = management.sections || {};

  const sections = [
    {
      id: "navbar",
      name: sectionNames.navbar || "Navbar",
      icon: Menu,
      component: NavbarManagement,
    },
    {
      id: "hero",
      name: sectionNames.hero || "Hero",
      icon: LayoutTemplate,
      component: HeroManagement,
    },
    {
      id: "stats",
      name: sectionNames.stats || "Stats",
      icon: BarChart3,
      component: StatsManagement,
    },
    {
      id: "features",
      name: sectionNames.features || "Features",
      icon: Boxes,
      component: FeatureManagement,
    },
    {
      id: "showcase",
      name: sectionNames.showcase || "Showcase",
      icon: Images,
      component: ShowcaseManagement,
    },
    {
      id: "pricing",
      name: sectionNames.pricing || "Pricing",
      icon: CreditCard,
      component: PricingManager,
    },
    {
      id: "testimonials",
      name: sectionNames.testimonials || "Testimonials",
      icon: MessageSquareQuote,
      component: TestimonialsManagement,
    },
    {
      id: "faq",
      name: sectionNames.faq || "FAQ",
      icon: CircleHelp,
      component: FAQManagement,
    },
    {
      id: "integrations",
      name: sectionNames.integrations || "Integrations",
      icon: Plug,
      component: IntegrationsManagement,
    },
    {
      id: "cta",
      name: sectionNames.cta || "CTA",
      icon: MousePointerClick,
      component: CTAManagement,
    },
    {
      id: "footer",
      name: sectionNames.footer || "Footer",
      icon: PanelsTopLeft,
      component: FooterManagement,
    },
  ];

  const active = sections.find(
    (section) => section.id === activeSection
  );

  const ActiveComponent = active?.component;

  const isCurrentVisible =
    visibility[active?.id] ?? true;

  return (
    <div className="mx-auto w-full max-w-7xl min-w-0 space-y-5 overflow-x-hidden p-3 sm:space-y-6 sm:p-4 md:space-y-8 md:p-8">

      {/* Header */}
      <div
        className="
          relative min-w-0 overflow-hidden rounded-2xl
          border border-slate-200
          bg-white
          p-4 shadow-sm
          transition-colors
          dark:border-white/10
          dark:bg-[#111827]
          sm:rounded-3xl sm:p-6
          md:p-8
        "
      >
        {/* Decorative background */}
        <div
          className="
            pointer-events-none absolute
            -right-10 -top-10
            h-40 w-40 rounded-full
            bg-indigo-500/10
            blur-3xl
            sm:h-60 sm:w-60
            dark:bg-indigo-500/10
          "
        />

        <div
          className="
            pointer-events-none absolute
            -bottom-10 -left-10
            h-40 w-40 rounded-full
            bg-violet-500/10
            blur-3xl
            sm:h-60 sm:w-60
            dark:bg-violet-500/10
          "
        />

        <div
          className="
            relative z-10 flex min-w-0
            flex-col gap-4
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          <div className="min-w-0">
            <div
              className="
                inline-flex max-w-full items-center gap-2
                rounded-full
                border border-indigo-200
                bg-indigo-50
                px-3 py-1
                text-xs font-semibold
                text-indigo-600
                backdrop-blur-md
                dark:border-indigo-400/30
                dark:bg-indigo-500/20
                dark:text-indigo-300
              "
            >
              <Sparkles
                size={14}
                className="shrink-0 animate-pulse"
              />

              <span className="truncate">
                {management.pageBuilder || "Page Builder"}
              </span>
            </div>

            <h1
              className="
                mt-3 break-words
                text-2xl font-black
                tracking-tight
                text-slate-900
                dark:text-white
                sm:text-3xl
                md:text-4xl
              "
            >
              {management.title || "Landing Customizer"}
            </h1>

            <p
              className="
                mt-2 max-w-2xl
                break-words
                text-xs leading-6
                text-slate-500
                dark:text-slate-300
                sm:text-sm
                md:text-base
              "
            >
              {management.description ||
                "Tailor, arrange, and control section visibility for your landing page."}
            </p>
          </div>

          <div
            className="
              flex w-fit max-w-full shrink-0
              items-center gap-2
              self-start rounded-2xl
              border border-slate-200
              bg-slate-50
              px-3 py-2
              backdrop-blur-md
              dark:border-white/10
              dark:bg-white/5
              sm:self-auto
              sm:px-4 sm:py-2.5
            "
          >
            <Layers
              className="shrink-0 text-indigo-500 dark:text-indigo-400"
              size={20}
            />

            <div className="min-w-0 text-xs">
              <p
                className="
                  whitespace-nowrap
                  font-medium
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {management.totalSections || "Total Sections"}
              </p>

              <p
                className="
                  whitespace-nowrap
                  font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                {sections.length}{" "}
                {management.modules || "Modules"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Builder */}
      <div className="min-w-0 space-y-4 sm:space-y-6">

        {/* Navigation */}
        <div
          className="
            sticky top-2 z-30
            min-w-0 overflow-hidden
            rounded-2xl
            border border-slate-200/80
            bg-white/90
            p-1.5
            shadow-xl shadow-slate-200/30
            backdrop-blur-xl
            dark:border-white/10
            dark:bg-[#0f1117]/90
            dark:shadow-none
            sm:top-4 sm:p-2
          "
        >
          <div
            className="
              flex min-w-0 gap-1.5
              overflow-x-auto overflow-y-hidden
              p-1
              scroll-smooth
              overscroll-x-contain
              hide-scrollbar
              sm:gap-2
            "
          >
            {sections.map((section) => {
              const Icon = section.icon;

              const isActive =
                activeSection === section.id;

              const isVisible =
                visibility[section.id] ?? true;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() =>
                    setActiveSection(section.id)
                  }
                  className={`
                    group relative flex shrink-0
                    items-center gap-2
                    rounded-xl
                    px-3 py-2.5
                    text-xs font-semibold
                    transition-all duration-300
                    sm:gap-2.5 sm:px-4
                    sm:text-sm

                    ${
                      isActive
                        ? "scale-[1.02] bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                    }
                  `}
                >
                  <Icon
                    size={17}
                    className={`
                      shrink-0 transition-transform
                      duration-300
                      group-hover:scale-110

                      ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                      }
                    `}
                  />

                  <span className="whitespace-nowrap">
                    {section.name}
                  </span>

                  <span
                    className={`
                      h-2 w-2 shrink-0 rounded-full
                      transition-all duration-300

                      ${
                        isVisible
                          ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                          : "bg-slate-300 dark:bg-slate-600"
                      }
                    `}
                    title={
                      isVisible
                        ? management.visible || "Visible"
                        : management.hiddenStatus || "Hidden"
                    }
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Visibility Bar */}
        {active && (
          <div
            className="
              flex min-w-0 flex-col gap-4
              rounded-2xl
              border border-slate-200/80
              bg-slate-50/70
              p-3
              shadow-sm
              transition-all
              dark:border-white/10
              dark:bg-white/[0.02]
              sm:p-5
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            <div className="flex min-w-0 items-start gap-3 sm:gap-4">

              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-indigo-500/10
                  text-indigo-600
                  shadow-inner
                  dark:bg-indigo-500/20
                  dark:text-indigo-400
                  sm:h-12 sm:w-12 sm:rounded-2xl
                "
              >
                {active.icon && (
                  <active.icon size={22} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    className="
                      break-words
                      text-base font-bold
                      text-slate-900
                      dark:text-white
                      sm:text-lg
                    "
                  >
                    {active.name}{" "}
                    {management.section || "Section"}
                  </h2>

                  <span
                    className={`
                      rounded-full
                      px-2 py-0.5
                      text-[10px] font-bold
                      uppercase tracking-wide
                      sm:px-2.5 sm:text-xs

                      ${
                        isCurrentVisible
                          ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
                      }
                    `}
                  >
                    {isCurrentVisible
                      ? management.activeOnPage || "Active on Page"
                      : management.hidden || "Hidden"}
                  </span>
                </div>

                <p
                  className="
                    mt-1 break-words
                    text-xs leading-5
                    text-slate-500
                    dark:text-slate-400
                    sm:text-sm
                  "
                >
                  {management.visibilityDescription ||
                    "Toggle whether this section appears on your live website."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleSection(active.id)
              }
              className={`
                flex w-full shrink-0
                items-center justify-center gap-2
                rounded-xl
                px-4 py-2.5
                text-xs font-bold
                shadow-sm
                transition-all duration-200
                hover:scale-[1.02]
                active:scale-[0.98]
                sm:w-auto sm:px-5 sm:text-sm

                ${
                  isCurrentVisible
                    ? "border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                    : "border border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
                }
              `}
            >
              {isCurrentVisible ? (
                <>
                  <EyeOff size={17} className="shrink-0" />
                  {management.hideSection || "Hide Section"}
                </>
              ) : (
                <>
                  <Eye size={17} className="shrink-0" />
                  {management.showSection || "Show Section"}
                </>
              )}
            </button>
          </div>
        )}

        {/* Editor */}
        <div
          className="
            relative min-h-[350px]
            min-w-0 max-w-full
            overflow-hidden
            rounded-2xl
            border border-slate-200/80
            bg-white
            p-3
            shadow-sm
            transition-all
            dark:border-white/10
            dark:bg-[#0f1117]/50
            sm:min-h-[420px]
            sm:rounded-3xl
            sm:p-5
            md:p-8
          "
        >
          {ActiveComponent ? (
            <ActiveComponent />
          ) : (
            <div
              className="
                flex flex-col
                items-center
                justify-center
                py-16 text-center
                sm:py-24
              "
            >
              <div
                className="
                  mb-4 flex h-16 w-16
                  items-center justify-center
                  rounded-2xl
                  border border-dashed
                  border-slate-300
                  bg-slate-50
                  text-slate-400
                  dark:border-white/15
                  dark:bg-white/5
                  dark:text-slate-500
                  sm:h-20 sm:w-20 sm:rounded-3xl
                "
              >
                <Construction
                  size={34}
                  className="text-amber-500"
                />
              </div>

              <h2
                className="
                  break-words
                  text-xl font-bold
                  text-slate-900
                  dark:text-white
                  sm:text-2xl
                "
              >
                {active?.name}{" "}
                {management.module || "Module"}
              </h2>

              <p
                className="
                  mt-2 max-w-md
                  text-xs leading-6
                  text-slate-500
                  dark:text-slate-400
                  sm:text-sm
                "
              >
                {management.underDevelopment ||
                  "This component configuration is currently under development and will be available soon."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}