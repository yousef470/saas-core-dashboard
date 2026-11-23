import { motion } from "framer-motion";
import {
  Check,
  LayoutDashboard,
  BarChart3,
  Users,
  CreditCard,
  Package,
  ShoppingCart,
  Bell,
  Shield,
  Settings,
  Calendar,
  MessageCircle,
  KanbanSquare,
} from "lucide-react";
import useTheme from "../../../hooks/useTheme";

const icons = {
  LayoutDashboard,
  BarChart3,
  Users,
  CreditCard,
  Package,
  ShoppingCart,
  Bell,
  Shield,
  Settings,
  Calendar,
  MessageCircle,
  KanbanSquare,
};

export default function FeatureCard({
  icon,
  title,
  description,
  image,
  bullets,
  position = "center",
}) {
  // 🔴 تصحيح: استدعاء lang من useTheme مباشرة ليعيد الرندر عند التغيير
  const { lang } = useTheme();

  const Icon = icons[icon] || LayoutDashboard;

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
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="
        group
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-indigo-500/40
        hover:shadow-2xl
        hover:shadow-indigo-600/10
        dark:border-white/10
        dark:bg-white/5
      "
    >
      <div
        className="
          mb-8
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-r
          from-indigo-600
          to-violet-600
          text-white
          shadow-lg
          shadow-indigo-600/30
        "
      >
        <Icon size={28} />
      </div>

      <h3
        className="
          mb-4
          text-2xl
          font-bold
          text-slate-900
          dark:text-white
        "
      >
        {displayTitle}
      </h3>

      <p
        className="
          mb-8
          leading-7
          text-slate-600
          dark:text-slate-400
        "
      >
        {displayDescription}
      </p>

      {image && (
        <div
          className="
            mb-8
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-slate-100
            dark:border-white/10
            dark:bg-[#0b1224]
          "
        >
          <img
            src={image}
            alt={displayTitle}
            className="
              h-44
              w-full
              object-cover
              transition-all
              duration-500
              group-hover:scale-110
            "
            style={{
              objectPosition: position,
            }}
          />
        </div>
      )}

      <div className="space-y-3">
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
                items-center
                gap-2
                text-sm
                text-slate-600
                dark:text-slate-300
              "
            >
              <Check
                size={16}
                className="shrink-0 text-emerald-400"
              />

              <span>{item}</span>
            </div>
          ))}
      </div>
    </motion.div>
  );
}