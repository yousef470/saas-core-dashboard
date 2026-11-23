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
        y: -10,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`relative flex h-full flex-col rounded-3xl border p-8 backdrop-blur-xl transition-all ${
        popular
          ? "border-indigo-500 bg-gradient-to-b from-indigo-50 to-white shadow-2xl shadow-indigo-500/10 dark:from-indigo-900/20 dark:to-[#0b1224] dark:shadow-indigo-500/20"
          : "border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
      }`}
    >
      {popular && (
        <div
          className="
            absolute
            -top-4
            left-1/2
            -translate-x-1/2
            rounded-full
            bg-gradient-to-r
            from-indigo-600
            to-violet-600
            px-5
            py-2
            text-sm
            font-semibold
            text-white
          "
        >
          {t.landing.pricing.mostPopular}
        </div>
      )}

      <h3
        className="
          flex
          min-h-[64px]
          items-center
          text-2xl
          font-bold
          text-slate-900
          dark:text-white
        "
      >
        {localizedName}
      </h3>

      {localizedDescription && (
        <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-600 dark:text-slate-400">
          {localizedDescription}
        </p>
      )}

      <div className="mb-8 mt-5 flex min-h-[90px] flex-col justify-center">
        <span className="text-5xl font-black text-slate-900 dark:text-white">
          ${price}
        </span>

        <span className="ml-2 text-slate-500 dark:text-slate-400">
          {t.landing.pricing.oneTime}
        </span>
      </div>

      <div
        className="
          mb-8
          max-h-[280px]
          flex-1
          space-y-4
          overflow-y-auto
          pr-2
        "
      >
        {localizedFeatures.map((feature, index) => (
          <div
            key={`${id}-feature-${index}`}
            className="
              flex
              items-center
              gap-3
              text-slate-700
              dark:text-slate-300
            "
          >
            <Check
              size={18}
              className="shrink-0 text-emerald-500 dark:text-emerald-400"
            />

            {feature}
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <button
          onClick={() => navigate(`/checkout/${id}`)}
          className={`w-full rounded-2xl py-4 font-semibold transition-all ${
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