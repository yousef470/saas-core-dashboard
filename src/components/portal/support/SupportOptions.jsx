import { MessageCircle, Mail, HelpCircle } from "lucide-react";

import SupportCard from "./SupportCard";

function SupportOptions({ isArabic, supportTeam = [], onSelectEmployee }) {
  const handleContactSupport = () => {
    if (!supportTeam.length) {
      return;
    }

    onSelectEmployee(supportTeam[0].id);
  };

  return (
    <section className="min-w-0">
      {" "}
      <div className="mb-4">
        <h2
          className="text-lg font-bold"
          style={{
            color: "var(--text-main)",
          }}
        >
          {isArabic ? "خيارات الدعم" : "Support Options"}{" "}
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isArabic
            ? "اختر الطريقة المناسبة للحصول على المساعدة."
            : "Choose the best way to get the help you need."}
        </p>
      </div>
      <div
        className="
      grid
      grid-cols-1
      gap-4
      sm:grid-cols-2
      xl:grid-cols-3
      xl:gap-3
      2xl:gap-4
    "
      >
        <SupportCard
          isArabic={isArabic}
          icon={<MessageCircle size={21} />}
          title={isArabic ? "تواصل معنا" : "Contact Support"}
          description={
            isArabic
              ? "تواصل مباشرة مع المالك أو أحد أعضاء فريق الدعم المعين لحسابك."
              : "Chat directly with the owner or a member of your assigned support team."
          }
          action={isArabic ? "بدء المحادثة" : "Start Conversation"}
          iconClass="text-indigo-600 dark:text-indigo-400"
          iconBg="bg-indigo-500/10"
          onClick={handleContactSupport}
        />

        <SupportCard
          isArabic={isArabic}
          icon={<Mail size={21} />}
          title={isArabic ? "البريد الإلكتروني" : "Email Support"}
          description={
            isArabic
              ? "تواصل معنا عبر البريد الإلكتروني للاستفسارات العامة."
              : "Reach out through email for general support and inquiries."
          }
          action={isArabic ? "إرسال رسالة" : "Send Message"}
          iconClass="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-500/10"
        />

        <SupportCard
          isArabic={isArabic}
          icon={<HelpCircle size={21} />}
          title={isArabic ? "الأسئلة الشائعة" : "FAQ"}
          description={
            isArabic
              ? "اعثر على إجابات سريعة للأسئلة والمشاكل الأكثر شيوعًا."
              : "Find quick answers to the most common questions and issues."
          }
          action={isArabic ? "عرض الأسئلة" : "View FAQ"}
          iconClass="text-amber-600 dark:text-amber-400"
          iconBg="bg-amber-500/10"
        />
      </div>
    </section>
  );
}

export default SupportOptions;
