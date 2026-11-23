import { motion } from "framer-motion";

import {
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
} from "lucide-react";

import useIntegrations from "../../hooks/useIntegrations";
import useTheme from "../../hooks/useTheme";

const iconMap = {
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
};

export default function Integrations() {
  const { integrations } = useIntegrations();
  const { lang } = useTheme();

  if (!integrations?.enabled) {
    return null;
  }

  const visibleItems =
    integrations.items?.filter(
      (item) => item.enabled
    ) || [];

  return (
    <section
      id="integrations"
      className="bg-slate-50 py-32 dark:bg-[#060a13]"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">

          <span className="font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {integrations.badge?.[lang] || integrations.badge?.en}
          </span>

          <h2 className="mt-5 text-5xl font-black text-slate-900 dark:text-white">
            {integrations.title?.[lang] || integrations.title?.en}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            {integrations.subtitle?.[lang] || integrations.subtitle?.en}
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {visibleItems.map((item, index) => {
            const Icon =
              iconMap[item.icon] || Atom;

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
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  hover:border-indigo-500/40
                  hover:shadow-xl
                  hover:shadow-indigo-600/10
                  dark:border-white/10
                  dark:bg-white/5
                  dark:backdrop-blur-xl
                "
              >

                <div
                  className="
                    mb-6
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-r
                    from-indigo-600
                    to-violet-600
                  "
                >
                  <Icon
                    size={30}
                    className="text-white"
                  />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {item.title?.[lang] || item.title?.en}
                </h3>

                <p className="mt-3 text-slate-600 dark:text-slate-400">
                  {item.desc?.[lang] || item.desc?.en}
                </p>

                <div
                  className="
                    mt-8
                    inline-flex
                    rounded-full
                    border
                    border-emerald-500/20
                    bg-emerald-500/10
                    px-4
                    py-2
                    text-sm
                    text-emerald-600
                    dark:text-emerald-400
                  "
                >
                  {item.badge?.[lang] || item.badge?.en}
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}