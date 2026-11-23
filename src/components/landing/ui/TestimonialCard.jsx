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
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      dir={lang === "ar" ? "rtl" : "ltr"}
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
        hover:shadow-2xl
        hover:shadow-indigo-600/10
        dark:border-white/10
        dark:bg-white/5
      "
    >
      {/* User */}
      <div className="mb-6 flex items-center gap-4">
        {avatar ? (
          <img
            src={avatar}
            alt={localizedName}
            className="
              h-14
              w-14
              shrink-0
              rounded-full
              object-cover
            "
          />
        ) : (
          <div
            className="
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-indigo-600
              to-violet-600
              text-xl
              font-bold
              text-white
            "
          >
            {localizedName.charAt(0)}
          </div>
        )}

        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">
            {localizedName}
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {localizedRole}
          </p>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-5 flex gap-1">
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
      <p className="leading-7 italic text-slate-700 dark:text-slate-300">
        "{localizedQuote}"
      </p>
    </motion.div>
  );
}