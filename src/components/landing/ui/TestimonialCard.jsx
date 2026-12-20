import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function TestimonialCard({
  name,
  role,
  quote,
  rating,
  avatar,
  lang = "en",
}) {
  const localizedName =
    typeof name === "object"
      ? name?.[lang] ||
        name?.en ||
        name?.ar ||
        ""
      : name || "";

  const localizedRole =
    typeof role === "object"
      ? role?.[lang] ||
        role?.en ||
        role?.ar ||
        ""
      : role || "";

  const localizedQuote =
    typeof quote === "object"
      ? quote?.[lang] ||
        quote?.en ||
        quote?.ar ||
        ""
      : quote || "";

  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
      }}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="
        h-full
        min-w-0
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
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
      {/* User */}
      <div className="mb-5 flex min-w-0 items-center gap-3 sm:mb-6 sm:gap-4">
        {avatar ? (
          <img
            src={avatar}
            alt={localizedName}
            loading="lazy"
            className="
              h-12
              w-12
              shrink-0
              rounded-full
              object-cover
              sm:h-14
              sm:w-14
            "
          />
        ) : (
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-indigo-600
              to-violet-600
              text-lg
              font-bold
              text-white
              sm:h-14
              sm:w-14
              sm:text-xl
            "
          >
            {localizedName.charAt(0)}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="break-words text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {localizedName}
          </h3>

          <p className="mt-1 break-words text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            {localizedRole}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-4 flex gap-1 sm:mb-5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={16}
            fill={
              i <= rating
                ? "#facc15"
                : "transparent"
            }
            color="#facc15"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="break-words text-sm leading-6 italic text-slate-700 sm:text-base sm:leading-7 dark:text-slate-300">
        "{localizedQuote}"
      </p>
    </motion.div>
  );
}