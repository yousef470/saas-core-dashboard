import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import useCTA from "../../../hooks/useCTA";
import useTheme from "../../../hooks/useTheme";

export default function CTA() {
  const { cta } = useCTA();
  const { lang } = useTheme();

  if (!cta?.enabled) return null;

  const language = lang === "ar" ? "ar" : "en";

  return (
    <section className="py-32 bg-white dark:bg-[#050b16]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            rounded-[40px]
            border
            border-slate-200
            bg-gradient-to-r
            from-indigo-50
            via-violet-50
            to-pink-50
            dark:border-white/10
            dark:from-indigo-900/40
            dark:via-violet-900/30
            dark:to-pink-900/30
            p-20
            text-center
            shadow-2xl
            shadow-indigo-900/10
            dark:shadow-indigo-900/20
          "
        >
          <span
            className="inline-flex mb-6 rounded-full bg-indigo-100 border border-indigo-200 px-4 py-2 text-indigo-700 dark:bg-indigo-600/20 dark:border-indigo-500/30 dark:text-indigo-300 text-sm font-semibold"
          >
            {cta.badge?.[language] || cta.badge?.en || ""}
          </span>

          <h2 className="text-5xl font-black text-slate-900 dark:text-white">
            {cta.title?.[language] || cta.title?.en || ""}
          </h2>

          <p className="mt-8 text-slate-600 dark:text-slate-300 text-xl leading-9 max-w-3xl mx-auto">
            {cta.description?.[language] || cta.description?.en || ""}
          </p>

          <div className="mt-12 flex justify-center gap-5 flex-wrap">
            <Link
              to={cta.primaryLink}
              className="
                group
                px-8
                py-5
                rounded-2xl
                bg-gradient-to-r
                from-indigo-600
                to-violet-600
                text-white
                font-semibold
                flex
                items-center
                gap-2
                hover:scale-105
                transition-all
              "
            >
              {cta.primaryText?.[language] ||
                cta.primaryText?.en ||
                ""}

              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <Link
              to={cta.secondaryLink}
              className="
                px-8
                py-5
                rounded-2xl
                border
                border-slate-300
                text-slate-800
                hover:bg-slate-100
                dark:border-slate-600
                dark:text-white
                dark:hover:bg-slate-800
                transition-all
              "
            >
              {cta.secondaryText?.[language] ||
                cta.secondaryText?.en ||
                ""}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}