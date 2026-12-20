const mutedTextClasses = "text-slate-500 dark:text-slate-400";

export default function SubscriptionHeader({ isArabic }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
        {isArabic ? "إدارة الحساب" : "Account Management"}
      </p>

      <h1 className="mt-1 break-words text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {isArabic ? "الاشتراك" : "My Subscription"}
      </h1>

      <p className={`mt-2 max-w-2xl break-words text-sm leading-6 ${mutedTextClasses}`}>
        {isArabic
          ? "عرض خطتك الحالية وتفاصيل الاشتراك والمدفوعات."
          : "View your current plan, subscription details, and payments."}
      </p>
    </div>
  );
}