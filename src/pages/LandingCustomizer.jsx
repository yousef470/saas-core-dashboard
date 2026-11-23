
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
    <div className="mx-auto max-w-7xl space-y-8 p-4 md:p-8">

      {/* Header */}
      <div
        className="
          relative overflow-hidden rounded-3xl
          border border-slate-200
          bg-white
          p-6 shadow-sm
          transition-colors
          dark:border-white/10
          dark:bg-[#111827]
          sm:p-8
        "
      >
        {/* Decorative background */}
        <div
          className="
            pointer-events-none absolute
            -right-10 -top-10
            h-60 w-60 rounded-full
            bg-indigo-500/10
            blur-3xl
            dark:bg-indigo-500/10
          "
        />

        <div
          className="
            pointer-events-none absolute
            -bottom-10 -left-10
            h-60 w-60 rounded-full
            bg-violet-500/10
            blur-3xl
            dark:bg-violet-500/10
          "
        />

        <div
          className="
            relative z-10 flex flex-col gap-4
            sm:flex-row sm:items-center sm:justify-between
          "
        >
          <div>
            <div
              className="
                inline-flex items-center gap-2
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
                className="animate-pulse"
              />

              {management.pageBuilder || "Page Builder"}
            </div>

            <h1
              className="
                mt-3 text-3xl font-black
                tracking-tight
                text-slate-900
                dark:text-white
                sm:text-4xl
              "
            >
              {management.title || "Landing Customizer"}
            </h1>

            <p
              className="
                mt-2 max-w-2xl
                text-sm text-slate-500
                dark:text-slate-300
                sm:text-base
              "
            >
              {management.description ||
                "Tailor, arrange, and control section visibility for your landing page."}
            </p>
          </div>

          <div
            className="
              flex items-center gap-2
              self-start rounded-2xl
              border border-slate-200
              bg-slate-50
              px-4 py-2.5
              backdrop-blur-md
              dark:border-white/10
              dark:bg-white/5
              sm:self-auto
            "
          >
            <Layers
              className="text-indigo-500 dark:text-indigo-400"
              size={20}
            />

            <div className="text-xs">
              <p
                className="
                  font-medium
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {management.totalSections ||
                  "Total Sections"}
              </p>

              <p
                className="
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
      <div className="space-y-6">

        {/* Navigation */}
        <div
          className="
            sticky top-4 z-30
            rounded-2xl
            border border-slate-200/80
            bg-white/90
            p-2
            shadow-xl shadow-slate-200/30
            backdrop-blur-xl
            dark:border-white/10
            dark:bg-[#0f1117]/90
            dark:shadow-none
          "
        >
          <div
            className="
              flex gap-2 overflow-x-auto
              p-1 hide-scrollbar
              scroll-smooth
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
                  onClick={() =>
                    setActiveSection(section.id)
                  }
                  className={`
                    group relative flex shrink-0
                    items-center gap-2.5
                    rounded-xl px-4 py-2.5
                    text-xs font-semibold
                    transition-all duration-300
                    md:text-sm

                    ${
                      isActive
                        ? "scale-[1.02] bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                    }
                  `}
                >
                  <Icon
                    size={18}
                    className={`
                      transition-transform
                      duration-300
                      group-hover:scale-110

                      ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                      }
                    `}
                  />

                  <span>{section.name}</span>

                  <span
                    className={`
                      h-2 w-2 rounded-full
                      transition-all duration-300

                      ${
                        isVisible
                          ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                          : "bg-slate-300 dark:bg-slate-600"
                      }
                    `}
                    title={
                      isVisible
                        ? management.visible ||
                          "Visible"
                        : management.hiddenStatus ||
                          "Hidden"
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
              flex flex-col gap-4
              rounded-2xl
              border border-slate-200/80
              bg-slate-50/70
              p-5
              shadow-sm
              transition-all
              dark:border-white/10
              dark:bg-white/[0.02]
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div className="flex items-center gap-4">

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-2xl
                  bg-indigo-500/10
                  text-indigo-600
                  shadow-inner
                  dark:bg-indigo-500/20
                  dark:text-indigo-400
                "
              >
                {active.icon && (
                  <active.icon size={24} />
                )}
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <h2
                    className="
                      text-lg font-bold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {active.name}{" "}
                    {management.section || "Section"}
                  </h2>

                  <span
                    className={`
                      rounded-full
                      px-2.5 py-0.5
                      text-xs font-bold
                      uppercase tracking-wide

                      ${
                        isCurrentVisible
                          ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
                      }
                    `}
                  >
                    {isCurrentVisible
                      ? management.activeOnPage ||
                        "Active on Page"
                      : management.hidden ||
                        "Hidden"}
                  </span>
                </div>

                <p
                  className="
                    mt-0.5 text-xs
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {management.visibilityDescription ||
                    "Toggle whether this section appears on your live website."}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                toggleSection(active.id)
              }
              className={`
                flex items-center
                justify-center gap-2
                rounded-xl
                px-5 py-2.5
                text-sm font-bold
                shadow-sm
                transition-all duration-200
                hover:scale-[1.02]
                active:scale-[0.98]

                ${
                  isCurrentVisible
                    ? "border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                    : "border border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
                }
              `}
            >
              {isCurrentVisible ? (
                <>
                  <EyeOff size={18} />
                  {management.hideSection ||
                    "Hide Section"}
                </>
              ) : (
                <>
                  <Eye size={18} />
                  {management.showSection ||
                    "Show Section"}
                </>
              )}
            </button>
          </div>
        )}

        {/* Editor */}
        <div
          className="
            relative min-h-[420px]
            rounded-3xl
            border border-slate-200/80
            bg-white
            p-6
            shadow-sm
            transition-all
            dark:border-white/10
            dark:bg-[#0f1117]/50
            sm:p-8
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
                py-24 text-center
              "
            >
              <div
                className="
                  mb-4 flex h-20 w-20
                  items-center justify-center
                  rounded-3xl
                  border border-dashed
                  border-slate-300
                  bg-slate-50
                  text-slate-400
                  dark:border-white/15
                  dark:bg-white/5
                  dark:text-slate-500
                "
              >
                <Construction
                  size={40}
                  className="text-amber-500"
                />
              </div>

              <h2
                className="
                  text-2xl font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                {active?.name}{" "}
                {management.module || "Module"}
              </h2>

              <p
                className="
                  mt-2 max-w-md
                  text-sm
                  text-slate-500
                  dark:text-slate-400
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

