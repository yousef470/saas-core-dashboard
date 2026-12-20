import { motion } from "framer-motion";
import { Check, LayoutDashboard } from "lucide-react";

import { featureIconMap } from "../../../data/featureIcons";
import useTheme from "../../../hooks/useTheme";

export default function FeatureCard({
  icon,
  title,
  description,
  image,
  bullets,
  position = "center",
}) {
  const { lang } = useTheme();

  const Icon = featureIconMap[icon] || LayoutDashboard;

  const displayTitle =
    typeof title === "object"
      ? title?.[lang] || title?.en || title?.ar || ""
      : title || "";

  const displayDescription =
    typeof description === "object"
      ? description?.[lang] ||
        description?.en ||
        description?.ar ||
        ""
      : description || "";

  const displayBullets = Array.isArray(bullets)
    ? bullets
    : bullets?.[lang] ||
      bullets?.en ||
      bullets?.ar ||
      [];

  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{ duration: 0.25 }}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="
        group
        h-full
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-indigo-500/40
        hover:shadow-xl
        hover:shadow-indigo-600/10
        sm:p-6
        lg:p-7
        dark:border-white/10
        dark:bg-white/5
      "
    >
      {/* Icon */}
      <div
        className="
          mb-5
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-gradient-to-r
          from-indigo-600
          to-violet-600
          text-white
          shadow-lg
          shadow-indigo-600/30
          sm:mb-6
          sm:h-14
          sm:w-14
          sm:rounded-2xl
        "
      >
        <Icon size={24} />
      </div>

      {/* Title */}
      <h3
        className="
          mb-3
          text-xl
          font-bold
          leading-snug
          text-slate-900
          sm:text-2xl
          dark:text-white
        "
      >
        {displayTitle}
      </h3>

      {/* Description */}
      <p
        className="
          mb-5
          text-sm
          leading-6
          text-slate-600
          sm:mb-6
          sm:text-base
          sm:leading-7
          dark:text-slate-400
        "
      >
        {displayDescription}
      </p>

      {/* Image */}
      {image && (
        <div
          className="
            mb-5
            overflow-hidden
            rounded-xl
            border
            border-slate-200
            bg-slate-100
            sm:mb-6
            sm:rounded-2xl
            dark:border-white/10
            dark:bg-[#0b1224]
          "
        >
          <img
            src={image}
            alt={displayTitle}
            loading="lazy"
            className="
              h-32
              w-full
              object-cover
              transition-transform
              duration-500
              sm:h-36
              lg:h-40
              lg:group-hover:scale-105
            "
            style={{
              objectPosition: position,
            }}
          />
        </div>
      )}

      {/* Feature List */}
      <div className="space-y-2.5 sm:space-y-3">
        {displayBullets
          ?.filter(
            (item) =>
              typeof item === "string" &&
              item.trim() !== ""
          )
          .map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="
                flex
                items-start
                gap-2
                text-sm
                leading-5
                text-slate-600
                dark:text-slate-300
              "
            >
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-emerald-500 dark:text-emerald-400"
              />

              <span>{item}</span>
            </div>
          ))}
      </div>
    </motion.div>
  );
}
