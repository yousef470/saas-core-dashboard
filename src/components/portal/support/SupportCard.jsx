import { ArrowRight, ArrowLeft } from "lucide-react";

function SupportCard({
  icon,
  title,
  description,
  action,
  iconClass,
  iconBg,
  onClick,
  isArabic,
}) {
  const ArrowIcon = isArabic
    ? ArrowLeft
    : ArrowRight;

  return (
    <div
      className="
        group
        rounded-2xl
        border
        border-slate-100
        p-5
        transition-all
        hover:-translate-y-0.5
        hover:border-indigo-200
        dark:border-slate-800
        dark:hover:border-indigo-800
      "
      style={{
        background: "var(--bg-card)",
        boxShadow:
          "0 6px 24px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div
        className={`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          ${iconBg}
          ${iconClass}
        `}
      >
        {icon}
      </div>

      <h3
        className="
          mt-4
          font-bold
        "
        style={{
          color: "var(--text-main)",
        }}
      >
        {title}
      </h3>

      <p className="
        mt-2
        text-sm
        leading-6
        text-slate-500
        dark:text-slate-400
      ">
        {description}
      </p>

      <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        className="
          mt-5
          inline-flex
          items-center
          gap-1.5
          text-sm
          font-semibold
          transition-all
          hover:gap-2
          hover:opacity-80
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
        style={{
          color: "var(--primary-color)",
        }}
      >
        {action}

        <ArrowIcon size={15} />
      </button>
    </div>
  );
}

export default SupportCard;