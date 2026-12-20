import { motion } from "framer-motion";

import { featureIconMap } from "../../data/featureIcons";

import useStats from "../../hooks/useStats";
import useTheme from "../../hooks/useTheme";

export default function Stats() {
  const { stats } = useStats();
  const { lang } = useTheme();

  const currentLang = lang === "ar" ? "ar" : "en";

  const getTitle = (title) => {
    if (!title) return "";

    if (typeof title === "object" && title !== null) {
      return (
        title[currentLang] ||
        title.en ||
        title.ar ||
        ""
      );
    }

    return title;
  };

  return (
    <section className="relative bg-slate-50 py-14 transition-colors dark:bg-[#050b16] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {stats
            .filter((item) => item.enabled)
            .map((item, index) => {
              const Icon =
                featureIconMap[item.icon] ||
                featureIconMap.LayoutDashboard;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -6,
                  }}
                  className="
                    min-w-0
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-3
                    shadow-sm
                    backdrop-blur-xl
                    transition-all
                    hover:border-indigo-500/40
                    hover:shadow-xl
                    hover:shadow-indigo-600/10
                    sm:rounded-3xl
                    sm:p-7
                    lg:p-8
                    dark:border-white/10
                    dark:bg-white/5
                  "
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon
                      size={22}
                      className="text-white sm:hidden"
                    />

                    <Icon
                      size={28}
                      className="hidden text-white sm:block"
                    />
                  </div>

                  <h3 className="break-words text-2xl font-black text-slate-900 sm:text-4xl dark:text-white">
                    {item.value}
                  </h3>

                  <p className="mt-2 break-words text-xs leading-5 text-slate-500 sm:mt-3 sm:text-base dark:text-slate-400">
                    {getTitle(item.title)}
                  </p>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}