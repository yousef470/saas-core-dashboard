import { MessageCircle } from "lucide-react";

function SupportContactCTA({
  isArabic,
  ArrowIcon,
  supportTeam = [],
  onSelectEmployee,
}) {
  const handleClick = () => {
    if (!supportTeam.length) {
      return;
    }

    onSelectEmployee(
      supportTeam[0].id,
    );
  };

  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-200/70
        p-6
        dark:border-slate-800
      "
      style={{
        background:
          "var(--bg-card)",
        boxShadow:
          "0 8px 30px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          bg-slate-100
          dark:bg-slate-800
        "
      >
        <MessageCircle
          size={21}
          style={{
            color:
              "var(--primary-color)",
          }}
        />
      </div>

      <h2
        className="
          mt-4
          text-lg
          font-bold
        "
        style={{
          color:
            "var(--text-main)",
        }}
      >
        {isArabic
          ? "تحتاج مساعدة؟"
          : "Need help?"}
      </h2>

      <p
        className="
          mt-2
          text-sm
          leading-6
          text-slate-500
          dark:text-slate-400
        "
      >
        {isArabic
          ? "ابدأ محادثة مباشرة مع المالك أو فريق الدعم للحصول على المساعدة."
          : "Start a direct conversation with the owner or your support team for assistance."}
      </p>

      <button
        type="button"
        onClick={handleClick}
        disabled={!supportTeam.length}
        className="
          mt-5
          inline-flex
          items-center
          gap-2
          rounded-xl
          px-4
          py-2.5
          text-sm
          font-semibold
          text-white
          transition-all
          hover:opacity-90
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
        style={{
          background:
            "var(--primary-color)",
        }}
      >
        {isArabic
          ? "تواصل الآن"
          : "Contact Now"}

        <ArrowIcon
          size={16}
        />
      </button>
    </div>
  );
}

export default SupportContactCTA;