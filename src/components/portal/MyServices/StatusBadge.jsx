export default function StatusBadge({ status, isArabic }) {
  const normalizedStatus = String(status || "").toLowerCase();

  const statusMap = {
    active: {
      en: "Active",
      ar: "نشطة",
      className:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    },

    completed: {
      en: "Completed",
      ar: "مكتمل",
      className:
        "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    },

    pending: {
      en: "Pending",
      ar: "قيد الانتظار",
      className:
        "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    },

    cancelled: {
      en: "Cancelled",
      ar: "ملغى",
      className:
        "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    },

    inactive: {
      en: "Inactive",
      ar: "غير نشطة",
      className:
        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    },
  };

  const current = statusMap[normalizedStatus];

  if (!current) {
    return (
      <span
        className="
          inline-flex max-w-full shrink-0
          rounded-full
          bg-slate-100
          px-3 py-1
          text-xs font-semibold
          text-slate-600
          dark:bg-slate-800
          dark:text-slate-300
        "
      >
        {status || (isArabic ? "غير محدد" : "Unknown")}
      </span>
    );
  }

  return (
    <span
      className={`
        inline-flex max-w-full shrink-0
        rounded-full
        px-3 py-1
        text-xs font-semibold
        ${current.className}
      `}
    >
      {isArabic ? current.ar : current.en}
    </span>
  );
}