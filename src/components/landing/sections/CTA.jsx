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
    <section className="bg-white py-16 transition-colors sm:py-20 lg:py-32 dark:bg-[#050b16]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          dir={language === "ar" ? "rtl" : "ltr"}
          className="
            rounded-3xl
            border
            border-slate-200
            bg-gradient-to-r
            from-indigo-50
            via-violet-50
            to-pink-50
            p-6
            text-center
            shadow-2xl
            shadow-indigo-900/10
            transition-colors
            sm:rounded-[40px]
            sm:p-10
            lg:p-20
            dark:border-white/10
            dark:from-indigo-900/40
            dark:via-violet-900/30
            dark:to-pink-900/30
            dark:shadow-indigo-900/20
          "
        >
          <span
            className="
              mb-5
              inline-flex
              rounded-full
              border
              border-indigo-200
              bg-indigo-100
              px-3
              py-1.5
              text-xs
              font-semibold
              text-indigo-700
              sm:mb-6
              sm:px-4
              sm:py-2
              sm:text-sm
              dark:border-indigo-500/30
              dark:bg-indigo-600/20
              dark:text-indigo-300
            "
          >
            {cta.badge?.[language] || cta.badge?.en || ""}
          </span>

          <h2 className="break-words text-3xl font-black leading-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            {cta.title?.[language] || cta.title?.en || ""}
          </h2>

          <p className="mx-auto mt-5 max-w-3xl break-words text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8 lg:mt-8 lg:text-xl lg:leading-9 dark:text-slate-300">
            {cta.description?.[language] || cta.description?.en || ""}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-5 lg:mt-12">
            <Link
              to={cta.primaryLink}
              className="
                group
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-indigo-600
                to-violet-600
                px-6
                py-4
                text-sm
                font-semibold
                text-white
                transition-all
                hover:scale-[1.02]
                sm:w-auto
                sm:rounded-2xl
                sm:px-8
                sm:py-5
                sm:text-base
                sm:hover:scale-105
              "
            >
              {cta.primaryText?.[language] ||
                cta.primaryText?.en ||
                ""}

              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to={cta.secondaryLink}
              className="
                flex
                w-full
                items-center
                justify-center
                rounded-xl
                border
                border-slate-300
                px-6
                py-4
                text-sm
                font-semibold
                text-slate-800
                transition-all
                hover:bg-slate-100
                sm:w-auto
                sm:rounded-2xl
                sm:px-8
                sm:py-5
                sm:text-base
                dark:border-slate-600
                dark:text-white
                dark:hover:bg-slate-800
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