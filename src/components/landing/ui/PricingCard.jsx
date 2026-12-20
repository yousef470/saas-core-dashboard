import { motion } from "framer-motion";
import { Check } from "lucide-react";
import useTheme from "../../../hooks/useTheme";
import { useNavigate } from "react-router-dom";

export default function PricingCard({
  id,
  name,
  description,
  price,
  popular,
  features = [],
}) {
  const { t, lang } = useTheme();
  const navigate = useNavigate();

  const localizedName =
    typeof name === "object"
      ? name?.[lang] || name?.en || name?.ar || ""
      : name || "";

  const localizedDescription =
    typeof description === "object"
      ? description?.[lang] ||
        description?.en ||
        description?.ar ||
        ""
      : description || "";

  const normalizedFeatures = Array.isArray(features)
    ? features
    : [];

  const localizedFeatures = normalizedFeatures.map((feature) => {
    if (feature && typeof feature === "object") {
      return (
        feature?.[lang] ||
        feature?.en ||
        feature?.ar ||
        ""
      );
    }

    return feature || "";
  });

  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
      }}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`relative flex h-full min-w-0 flex-col rounded-2xl border p-5 backdrop-blur-xl transition-all sm:rounded-3xl sm:p-7 lg:p-8 ${
        popular
          ? "border-indigo-500 bg-gradient-to-b from-indigo-50 to-white shadow-xl shadow-indigo-500/10 dark:from-indigo-900/20 dark:to-[#0b1224] dark:shadow-indigo-500/20"
          : "border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
      }`}
    >
      {/* Popular Badge */}

      {popular && (
        <div
          className="
            absolute
            -top-3
            left-1/2
            -translate-x-1/2
            whitespace-nowrap
            rounded-full
            bg-gradient-to-r
            from-indigo-600
            to-violet-600
            px-4
            py-1.5
            text-xs
            font-semibold
            text-white
            sm:-top-4
            sm:px-5
            sm:py-2
            sm:text-sm
          "
        >
          {t.landing.pricing.mostPopular}
        </div>
      )}

      {/* Plan Name */}

      <h3
        className="
          flex
          min-h-[52px]
          items-center
          break-words
          text-xl
          font-bold
          leading-snug
          text-slate-900
          sm:min-h-[64px]
          sm:text-2xl
          dark:text-white
        "
      >
        {localizedName}
      </h3>

      {/* Description */}

      {localizedDescription && (
        <p className="mt-2 min-h-[44px] break-words text-xs leading-5 text-slate-600 sm:min-h-[48px] sm:text-sm sm:leading-6 dark:text-slate-400">
          {localizedDescription}
        </p>
      )}

      {/* Price */}

      <div className="mb-6 mt-4 flex min-h-[76px] flex-col justify-center sm:mb-8 sm:mt-5 sm:min-h-[90px]">
        <span className="break-words text-4xl font-black text-slate-900 sm:text-5xl dark:text-white">
          ${price}
        </span>

        <span className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
          {t.landing.pricing.oneTime}
        </span>
      </div>

      {/* Features */}

      <div
        className="
          mb-6
          max-h-[260px]
          flex-1
          space-y-3
          overflow-y-auto
          pr-1
          sm:mb-8
          sm:max-h-[280px]
          sm:space-y-4
          sm:pr-2
        "
      >
        {localizedFeatures.map((feature, index) => (
          <div
            key={`${id}-feature-${index}`}
            className="
              flex
              items-start
              gap-2
              text-xs
              leading-5
              text-slate-700
              sm:gap-3
              sm:text-sm
              sm:leading-6
              dark:text-slate-300
            "
          >
            <Check
              size={17}
              className="mt-0.5 shrink-0 text-emerald-500 dark:text-emerald-400"
            />

            <span className="min-w-0 break-words">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Buy Button */}

      <div className="mt-auto">
        <button
          type="button"
          onClick={() => navigate(`/checkout/${id}`)}
          className={`w-full rounded-xl py-3 text-sm font-semibold transition-all sm:rounded-2xl sm:py-4 sm:text-base ${
            popular
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90"
              : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-transparent dark:text-white dark:hover:bg-slate-800"
          }`}
        >
          {t.landing.pricing.buyNow}
        </button>
      </div>
    </motion.div>
  );
}