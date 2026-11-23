import {
  Clock3,
  CheckCircle2,
} from "lucide-react";

function SupportHours({ isArabic }) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-100
        p-6
        dark:border-slate-800
      "
      style={{
        background: "var(--bg-card)",
        boxShadow:
          "0 8px 30px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div
        className="
          flex
          items-start
          gap-3
        "
      >
        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-slate-100
            dark:bg-slate-800/70
          "
        >
          <Clock3
            size={19}
            className="
              text-slate-500
              dark:text-slate-400
            "
          />
        </div>

        <div className="min-w-0">
          <h2
            className="
              font-bold
            "
            style={{
              color: "var(--text-main)",
            }}
          >
            {isArabic
              ? "ساعات الدعم"
              : "Support Hours"}
          </h2>

          <p className="
            mt-1
            text-sm
            leading-6
            text-slate-500
            dark:text-slate-400
          ">
            {isArabic
              ? "فريق الدعم متاح لمساعدتك من خلال المحادثة."
              : "Our support team is available to assist you through chat."}
          </p>
        </div>
      </div>

      <div
        className="
          mt-5
          rounded-2xl
          bg-emerald-500/10
          px-4
          py-3
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-emerald-600
            dark:text-emerald-400
          "
        >
          <CheckCircle2
            size={16}
          />

          {isArabic
            ? "الدعم متاح عبر المحادثة"
            : "Support is available via chat"}
        </div>
      </div>
    </div>
  );
}

export default SupportHours;