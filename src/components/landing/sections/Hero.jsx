import BrowserMockup from "../ui/BrowserMockup";
import DashboardPreview from "../ui/DashboardPreview";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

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
    if (value === null || value === undefined) {
      return "";
    }

    if (typeof value === "object") {
      return value[currentLang] || value.en || value.ar || "";
    }

    return value;
  };

  const getStatTitle = (stat) => {
    return getText(stat?.title);
  };

  const getTechText = (tech) => {
    if (typeof tech === "object" && tech !== null) {
      return getText(tech.text);
    }

    return tech || "";
  };

  const getButtonText = (button) => {
    return getText(button?.text);
  };

  const handleExploreDemo = () => {
    loginAsGuest("admin");
    navigate("/dashboard");
  };

  const usersStat = hero?.stats?.find((item) => item.id === "users");
  const revenueStat = hero?.stats?.find((item) => item.id === "revenue");
  const productsStat = hero?.stats?.find((item) => item.id === "products");
  const ordersStat = hero?.stats?.find((item) => item.id === "orders");

  return (
    <section className="relative min-h-screen overflow-hidden bg-white dark:bg-[#060a13] transition-colors">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#0b1224] dark:via-[#060a13] dark:to-[#060a13]" />

      <div className="absolute left-1/2 top-20 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[180px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-20 px-6 pb-20 pt-40 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          {/* Badge */}
          <span className="mb-8 inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-300">
            {getText(hero?.badge)}
          </span>

          {/* Title */}
          <h1 className="text-6xl font-black leading-tight text-slate-900 dark:text-white">
            {getText(hero?.title)}

            <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 dark:from-indigo-400 dark:via-violet-400 dark:to-pink-500 bg-clip-text text-transparent">
              {getText(hero?.titleHighlight)}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            {getText(hero?.description)}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            {/* Buy Now */}
            <a
              href="https://nexoradigital02.gumroad.com/l/saas-core-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:scale-105"
            >
              {getButtonText(hero?.primaryButton)}

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* Explore Demo */}
            <button
              type="button"
              onClick={handleExploreDemo}
              className="rounded-2xl border border-indigo-500/30 bg-indigo-50 px-7 py-4 font-semibold text-indigo-700 transition-all hover:border-indigo-500 hover:bg-indigo-100 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
            >
              {currentLang === "ar" ? "استكشف النسخة التجريبية" : "Explore Demo"}
            </button>

            {/* Secondary */}
            <a
              href={hero?.secondaryButton?.link || "#"}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-200 bg-slate-100 px-7 py-4 font-semibold text-slate-900 transition-all hover:border-slate-300 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#0f172a] dark:text-white dark:hover:border-slate-500 dark:hover:bg-[#162033]"
            >
              {getButtonText(hero?.secondaryButton)}
            </a>
          </div>

          {/* Tech Stack */}
          <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-slate-500 dark:text-slate-400">
            {(hero?.techStack || []).map((tech, index) => {
              const text = getTechText(tech);

              if (!text) {
                return null;
              }

              return (
                <div
                  key={tech?.id || `${text}-${index}`}
                  className="flex items-center gap-2"
                >
                  <div className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                  {text}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          className="relative"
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
            className="absolute -left-10 top-10 rounded-2xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/5 p-4 shadow-xl backdrop-blur-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getStatTitle(usersStat)}
            </p>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {usersStat?.value !== undefined
                ? Number(usersStat.value).toLocaleString()
                : "0"}
            </h3>

            <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
              ↑ {currentLang === "ar" ? "ينمو" : "Growing"}
            </p>
          </motion.div>

          {/* Revenue */}
          <motion.div
            className="absolute -right-10 bottom-10 rounded-2xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/5 p-4 shadow-xl backdrop-blur-2xl"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getStatTitle(revenueStat)}
            </p>

            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              $
              {revenueStat?.value !== undefined
                ? Number(revenueStat.value).toLocaleString()
                : "0"}
            </h3>

            <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
              ↑ {currentLang === "ar" ? "نشط" : "Active"}
            </p>
          </motion.div>

          {/* Products */}
          <motion.div
            className="absolute right-4 top-24 rounded-2xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/5 p-4 shadow-xl backdrop-blur-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
            }}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getStatTitle(productsStat)}
            </p>

            <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
              {productsStat?.value !== undefined
                ? Number(productsStat.value).toLocaleString()
                : "0"}
            </h3>
          </motion.div>

          {/* Orders */}
          <motion.div
            className="absolute bottom-24 left-6 rounded-2xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/5 p-4 shadow-xl backdrop-blur-2xl"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
            }}
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getStatTitle(ordersStat)}
            </p>

            <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
              {ordersStat?.value !== undefined
                ? Number(ordersStat.value).toLocaleString()
                : "0"}
            </h3>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 12, 0],
        }}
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