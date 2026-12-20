import BrowserMockup from "../ui/BrowserMockup";
import DashboardPreview from "../ui/DashboardPreview";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, BookOpen } from "lucide-react";

import { useNavigate } from "react-router-dom";

import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import useAuth from "../../../hooks/useAuth";

export default function Hero() {
  const { hero } = useHero();
  const { lang } = useTheme();
  const { loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const currentLang = lang === "ar" ? "ar" : "en";

  const getText = (value) => {
    if (value === null || value === undefined) return "";

    if (typeof value === "object") {
      return value[currentLang] || value.en || value.ar || "";
    }

    return value;
  };

  const getStatTitle = (stat) => getText(stat?.title);

  const getTechText = (tech) => {
    if (typeof tech === "object" && tech !== null) {
      return getText(tech.text);
    }

    return tech || "";
  };

  const getButtonText = (button) => getText(button?.text);

  const getStatValue = (stat) => {
    return stat?.value !== undefined && stat?.value !== null
      ? String(stat.value)
      : "0";
  };

  const handleExploreDemo = () => {
    loginAsGuest("admin");
    navigate("/dashboard");
  };

  const handleOpenGuide = () => {
    navigate("/demo-guide");
  };

  const usersStat = hero?.stats?.find((item) => item.id === "users");
  const revenueStat = hero?.stats?.find((item) => item.id === "revenue");
  const productsStat = hero?.stats?.find((item) => item.id === "products");
  const ordersStat = hero?.stats?.find((item) => item.id === "orders");

  const dashboardPreview = (
    <motion.div
      className="relative min-w-0 px-2 sm:px-4 lg:px-0"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 1,
        delay: 0.2,
        ease: "easeOut",
      }}
    >
      <BrowserMockup title={getText(hero?.browserTitle)}>
        <DashboardPreview image={hero?.heroImage} />
      </BrowserMockup>

      {/* Users */}
      <motion.div
        className="absolute left-0 top-4 z-10 rounded-xl border border-slate-200 bg-white/90 p-2.5 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/90 sm:-left-2 sm:top-10 sm:rounded-2xl sm:p-4 lg:-left-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <p className="text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
          {getStatTitle(usersStat)}
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-2xl">
          {getStatValue(usersStat)}
        </h3>

        <p className="mt-1 text-[10px] text-emerald-600 dark:text-emerald-400 sm:mt-2 sm:text-xs">
          ↑ {currentLang === "ar" ? "ينمو" : "Growing"}
        </p>
      </motion.div>

      {/* Revenue */}
      <motion.div
        className="absolute bottom-4 right-0 z-10 rounded-xl border border-slate-200 bg-white/90 p-2.5 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/90 sm:bottom-10 sm:-right-2 sm:rounded-2xl sm:p-4 lg:-right-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <p className="text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
          {getStatTitle(revenueStat)}
        </p>

        <h3 className="text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-2xl">
          {getStatValue(revenueStat)}
        </h3>

        <p className="mt-1 text-[10px] text-emerald-600 dark:text-emerald-400 sm:mt-2 sm:text-xs">
          ↑ {currentLang === "ar" ? "نشط" : "Active"}
        </p>
      </motion.div>

      {/* Products */}
      <motion.div
        className="absolute right-2 top-24 z-10 hidden rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/90 sm:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity }}
      >
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {getStatTitle(productsStat)}
        </p>

        <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
          {getStatValue(productsStat)}
        </h3>
      </motion.div>

      {/* Orders */}
      <motion.div
        className="absolute bottom-24 left-6 z-10 hidden rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/90 sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity }}
      >
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {getStatTitle(ordersStat)}
        </p>

        <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
          {getStatValue(ordersStat)}
        </h3>
      </motion.div>
    </motion.div>
  );

  const buttonBase =
    "flex h-[50px] min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-3 text-center text-sm font-semibold transition-all duration-300 sm:text-sm";

  return (
    <section className="relative min-h-screen overflow-hidden bg-white transition-colors dark:bg-[#060a13]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#0b1224] dark:via-[#060a13] dark:to-[#060a13]" />

      <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px] sm:h-[700px] sm:w-[700px] sm:blur-[160px] lg:h-[900px] lg:w-[900px] lg:blur-[180px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:gap-16 sm:px-6 sm:pb-20 sm:pt-32 lg:grid-cols-2 lg:gap-20 lg:pt-40">
        {/* LEFT */}
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          {/* Badge */}
          <span className="mb-6 inline-flex max-w-full rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-xs font-medium text-indigo-600 dark:text-indigo-300 sm:mb-8 sm:text-sm">
            {getText(hero?.badge)}
          </span>

          {/* Title */}
          <h1 className="break-words text-4xl font-black leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            {getText(hero?.title)}

            <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-pink-500">
              {getText(hero?.titleHighlight)}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:mt-8 sm:text-lg sm:leading-8">
            {getText(hero?.description)}
          </p>

          {/* Dashboard Preview - Mobile Only */}
          <div className="mt-10 lg:hidden">{dashboardPreview}</div>

          {/* Buttons */}
          <div className="mt-8 space-y-5 sm:mt-10">
            {/* Buy Now - Main Store Link */}
            <a
              href="https://nexoradigital02.gumroad.com/l/saas-core-pro"
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} group bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-600/25 hover:-translate-y-1 hover:shadow-indigo-600/40`}
            >
              {getButtonText(hero?.primaryButton)}

              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* Demo Buttons */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Explore Admin Dashboard */}
              <div className="flex min-w-0 flex-col gap-2">
                <button
                  type="button"
                  onClick={handleExploreDemo}
                  className={`${buttonBase} border border-indigo-500/30 bg-indigo-50 text-indigo-700 hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-100 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20`}
                >
                  Explore the Admin Dashboard
                </button>

                <p className="px-1 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-left">
                  {currentLang === "ar"
                    ? "استكشف لوحة الإدارة ببيانات تجريبية جاهزة. يمكنك التبديل بين لوحة الإدارة ولوحة العميل من أعلى الشاشة."
                    : "Explore the admin dashboard with sample data. Switch between the Admin and Customer dashboards from the top of the screen."}
                </p>
              </div>

              {/* Full Demo Guide */}
              <div className="flex min-w-0 flex-col gap-2">
                <button
                  type="button"
                  onClick={handleOpenGuide}
                  className={`${buttonBase} border border-slate-200 bg-slate-100 text-slate-900 hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#0f172a] dark:text-white dark:hover:border-slate-500 dark:hover:bg-[#162033]`}
                >
                  <BookOpen size={18} className="shrink-0" />
                  {currentLang === "ar"
                    ? "دليل التجربة الكامل"
                    : "Full Demo Guide"}
                </button>

                <p className="px-1 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-left">
                  {currentLang === "ar"
                    ? "تعرف على خطوات تجربة المنصة واستكشف أهم الأقسام والميزات."
                    : "Learn how to explore the platform and discover its main sections and features."}
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-500 dark:text-slate-400 sm:mt-12 sm:gap-8 sm:text-sm">
            {(hero?.techStack || []).map((tech, index) => {
              const text = getTechText(tech);

              if (!text) return null;

              return (
                <div
                  key={tech?.id || `${text}-${index}`}
                  className="flex items-center gap-2"
                >
                  <div className="h-2 w-2 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                  {text}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Dashboard Preview - Desktop Only */}
        <div className="hidden lg:block">{dashboardPreview}</div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 sm:block lg:bottom-10"
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
      >
        <ChevronDown
          size={32}
          className="text-slate-400 dark:text-slate-500"
        />
      </motion.div>
    </section>
  );
}