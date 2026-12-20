import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import useShowcase from "../../../hooks/useShowcase";
import useTheme from "../../../hooks/useTheme";

export default function Showcase() {
  const { pages } = useShowcase();
  const { lang } = useTheme();

  const enabledPages = pages.filter((page) => page.enabled);

  const [activeId, setActiveId] = useState(null);

  const active =
    enabledPages.find((page) => page.id === activeId) ||
    enabledPages[0];

  const getLocalizedValue = (value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value.en || value.ar || "";
    }

    return typeof value === "string" ? value : "";
  };

  const getLocalizedBullets = (bullets) => {
    if (!bullets) return [];

    if (
      typeof bullets === "object" &&
      !Array.isArray(bullets)
    ) {
      return (
        bullets[lang] ||
        bullets.en ||
        bullets.ar ||
        []
      );
    }

    return Array.isArray(bullets) ? bullets : [];
  };

  const activeTitle = getLocalizedValue(active?.title);
  const activeDescription = getLocalizedValue(active?.description);
  const activeBullets = getLocalizedBullets(active?.bullets);

  return (
    <section
      id="showcase"
      className="overflow-hidden bg-slate-50 py-16 transition-colors dark:bg-[#050b16] sm:py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Header */}

        <h2 className="break-words text-center text-3xl font-black leading-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
          {active
            ? lang === "ar"
              ? `استكشف ${activeTitle}`
              : `Explore ${activeTitle}`
            : lang === "ar"
              ? "استكشف منصتنا"
              : "Explore Our Platform"}
        </h2>

        <p className="mx-auto mt-4 mb-10 max-w-2xl text-center text-sm leading-6 text-slate-600 sm:mt-6 sm:mb-14 sm:text-base sm:leading-7 lg:mb-16 dark:text-slate-400">
          {lang === "ar"
            ? "اكتشف صفحات المنصة واستكشف الإمكانيات والتجارب المتاحة."
            : "Discover the platform's pages and explore its features and experiences."}
        </p>

        {/* Tabs */}

        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-12 sm:gap-4">
          {enabledPages.map((page) => {
            const title = getLocalizedValue(page.title);

            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveId(page.id)}
                className={`max-w-full break-words rounded-xl px-3 py-2 text-xs font-medium transition-all duration-300 sm:px-5 sm:py-3 sm:text-sm ${
                  active?.id === page.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#111827] dark:text-slate-400 dark:hover:bg-[#1e293b]"
                }`}
              >
                {title}
              </button>
            );
          })}
        </div>

        {/* Content */}

        {active && (
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:gap-14">

            {/* LEFT */}

            <div className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.id}-${lang}`}
                  initial={{
                    opacity: 0,
                    x: lang === "ar" ? 20 : -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: lang === "ar" ? -20 : 20,
                  }}
                  transition={{ duration: 0.3 }}
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >
                  <h3 className="mb-4 break-words text-2xl font-bold leading-tight text-slate-900 sm:mb-6 sm:text-3xl lg:text-4xl dark:text-white">
                    {activeTitle}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-slate-600 sm:mb-8 sm:text-base sm:leading-8 lg:text-lg dark:text-slate-400">
                    {activeDescription}
                  </p>

                  <div className="space-y-3 sm:space-y-4">
                    {activeBullets.map((item, index) => (
                      <div
                        key={`${active.id}-${index}`}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:text-base dark:text-slate-300"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />

                        <span className="min-w-0 break-words">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT */}

            <div className="relative min-w-0">
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-pink-500/10 blur-2xl sm:-inset-6 sm:rounded-[32px] sm:blur-3xl dark:from-indigo-600/20 dark:via-violet-600/20 dark:to-pink-600/20" />

              <div className="relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-900/10 sm:rounded-[28px] dark:border-white/10 dark:bg-[#0b1224] dark:shadow-indigo-900/40">

                {/* Browser Bar */}

                <div className="flex h-10 min-w-0 items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 sm:h-12 sm:gap-2 sm:px-5 dark:border-white/5 dark:bg-[#111827]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-red-500 sm:h-3 sm:w-3" />
                  <span className="h-2 w-2 shrink-0 rounded-full bg-yellow-500 sm:h-3 sm:w-3" />
                  <span className="h-2 w-2 shrink-0 rounded-full bg-green-500 sm:h-3 sm:w-3" />

                  <div className="ml-2 flex h-6 min-w-0 flex-1 items-center overflow-hidden rounded-lg bg-slate-200 px-2 text-[10px] text-slate-500 sm:ml-6 sm:h-7 sm:px-4 sm:text-xs dark:bg-[#1e293b] dark:text-slate-400">
                    <span className="truncate">
                      app.saascore.pro/{active.slug}
                    </span>
                  </div>
                </div>

                {/* Live Preview */}

                <div
                  className={`
                    absolute
                    top-12
                    z-10
                    ${lang === "ar" ? "left-3 sm:left-5" : "right-3 sm:right-5"}
                    rounded-full
                    bg-emerald-500/10
                    px-2
                    py-1
                    text-[10px]
                    font-semibold
                    text-emerald-600
                    sm:top-16
                    sm:px-3
                    sm:text-xs
                    dark:bg-emerald-500/20
                    dark:text-emerald-400
                  `}
                >
                  {lang === "ar"
                    ? "معاينة مباشرة"
                    : "Live Preview"}
                </div>

                {/* Image */}

                {active.image && (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${active.id}-${active.image}`}
                      src={active.image}
                      alt={activeTitle}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      loading="lazy"
                      className="block h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}