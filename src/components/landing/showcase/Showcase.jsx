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
      className="py-32 bg-slate-50 dark:bg-[#050b16] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <h2 className="text-5xl font-black text-center text-slate-900 dark:text-white">
          {lang === "ar"
            ? "استكشف جميع لوحات التحكم"
            : "Explore Every Dashboard"}
        </h2>

        <p className="text-center text-slate-600 dark:text-slate-400 mt-6 mb-16">
          {lang === "ar"
            ? "استعرض جميع الصفحات الرئيسية المتوفرة في SaaS Core Pro."
            : "Preview every major page included in SaaS Core Pro."}
        </p>

        {/* Tabs */}

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {enabledPages.map((page) => {
            const title = getLocalizedValue(page.title);

            return (
              <button
                key={page.id}
                onClick={() => setActiveId(page.id)}
                className={`px-5 py-3 rounded-xl transition-all duration-300 font-medium ${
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
          <div className="grid lg:grid-cols-[0.42fr_0.58fr] gap-14 items-center">

            {/* LEFT */}

            <div className="min-h-[320px]">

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
                  className="min-h-[320px]"
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >

                  <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                    {activeTitle}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 leading-8 text-lg mb-8">
                    {activeDescription}
                  </p>

                  <div className="space-y-4">
                    {activeBullets.map((item, index) => (
                      <div
                        key={`${active.id}-${index}`}
                        className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />

                        <span>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

            {/* RIGHT */}

            <div className="relative">

              <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-pink-500/10 dark:from-indigo-600/20 dark:via-violet-600/20 dark:to-pink-600/20 blur-3xl" />

              <div className="relative rounded-[28px] overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0b1224] shadow-2xl shadow-indigo-900/10 dark:shadow-indigo-900/40">

                {/* Browser Bar */}

                <div className="h-12 bg-slate-100 border-b border-slate-200 dark:bg-[#111827] dark:border-white/5 flex items-center px-5 gap-2">

                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />

                  <div className="ml-6 h-7 rounded-lg bg-slate-200 text-slate-500 dark:bg-[#1e293b] dark:text-slate-400 flex items-center px-4 text-xs">
                    app.saascore.pro/{active.slug}
                  </div>

                </div>

                {/* Live Preview */}

                <div
                  className={`
                    absolute
                    top-16
                    ${lang === "ar" ? "left-5" : "right-5"}
                    px-3
                    py-1
                    rounded-full
                    bg-emerald-500/10
                    dark:bg-emerald-500/20
                    text-emerald-600
                    dark:text-emerald-400
                    text-xs
                    font-semibold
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
                      className="w-full object-cover hover:scale-[1.02] transition-all duration-500"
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