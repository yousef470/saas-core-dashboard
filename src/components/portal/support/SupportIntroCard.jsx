import { Headphones } from "lucide-react";

function SupportIntroCard({ isArabic }) {
  return (
    <section
      className="
        rounded-3xl
        border
        border-slate-200/70
        p-6
        dark:border-slate-800
        sm:p-8
      "
      style={{
        background:
          "var(--bg-card)",
        boxShadow:
          "0 10px 35px rgba(15, 23, 42, 0.045)",
      }}
    >
      <div
        className="
          flex
          flex-col
          gap-6
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >
        <div
          className="
            flex
            min-w-0
            items-start
            gap-4
          "
        >
          <div
            className="
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-slate-100
              dark:bg-slate-800
            "
          >
            <Headphones
              size={27}
              style={{
                color:
                  "var(--primary-color)",
              }}
            />
          </div>

          <div className="min-w-0">
            <h2
              className="
                text-xl
                font-bold
              "
              style={{
                color:
                  "var(--text-main)",
              }}
            >
              {isArabic
                ? "كيف يمكننا مساعدتك؟"
                : "How can we help?"}
            </h2>

            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-6
                text-slate-500
                dark:text-slate-400
              "
            >
              {isArabic
                ? "فريق الدعم الخاص بحسابك جاهز لمساعدتك في الأسئلة المتعلقة بحسابك، الطلبات، الاشتراكات، والمدفوعات."
                : "Your assigned support team is ready to help with questions about your account, orders, subscriptions, and payments."}
            </p>
          </div>
        </div>

        <div
          className="
            inline-flex
            w-fit
            items-center
            gap-2
            rounded-full
            border
            border-emerald-200
            bg-emerald-50
            px-3.5
            py-2
            text-xs
            font-semibold
            text-emerald-700
            dark:border-emerald-900/60
            dark:bg-emerald-950/30
            dark:text-emerald-400
          "
        >
          <span
            className="
              h-2
              w-2
              rounded-full
              bg-emerald-500
            "
          />

          {isArabic
            ? "الدعم متاح"
            : "Support available"}
        </div>
      </div>
    </section>
  );
}

export default SupportIntroCard;