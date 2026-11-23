import { motion } from "framer-motion";

import {
  LayoutDashboard,
  Boxes,
  Smartphone,
  Moon,
  RefreshCcw,
  Cpu,
} from "lucide-react";

import useStats from "../../hooks/useStats";
import useTheme from "../../hooks/useTheme";

const ICON_MAP = {
  LayoutDashboard,
  Boxes,
  Smartphone,
  Moon,
  RefreshCcw,
  Cpu,
};

export default function Stats() {
  const { stats } = useStats();
  const { lang } = useTheme();

  const currentLang = lang === "ar" ? "ar" : "en";

  const getTitle = (title) => {
    if (!title) return "";

    // New bilingual structure
    if (typeof title === "object" && title !== null) {
      return (
        title[currentLang] ||
        title.en ||
        title.ar ||
        ""
      );
    }

    // Backward compatibility with old string structure
    return title;
  };

  return (
    <section className="relative bg-slate-50 py-24 dark:bg-[#050b16]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats
            .filter((item) => item.enabled)
            .map((item, index) => {
              const Icon =
                ICON_MAP[item.icon] || LayoutDashboard;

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
                    scale: 1.02,
                  }}
                  className="
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    p-8
                    shadow-sm
                    backdrop-blur-xl
                    transition-all
                    hover:border-indigo-500/40
                    hover:shadow-xl
                    hover:shadow-indigo-600/10
                    dark:border-white/10
                    dark:bg-white/5
                  "
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600">
                    <Icon
                      size={28}
                      className="text-white"
                    />
                  </div>

                  <h3 className="text-4xl font-black text-slate-900 dark:text-white">
                    {item.value}
                  </h3>

                  <p className="mt-3 text-slate-500 dark:text-slate-400">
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