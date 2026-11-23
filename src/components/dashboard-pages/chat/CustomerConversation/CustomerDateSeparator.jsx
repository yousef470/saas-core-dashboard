function getDateKey(date) {
  if (!date) {
    return "";
  }

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "";
  }

  return [value.getFullYear(), value.getMonth(), value.getDate()].join(
    "-",
  );
}

function formatDateSeparator(date, lang) {
  if (!date) {
    return "";
  }

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "";
  }

  const now = new Date();

  const todayKey = getDateKey(now);

  const messageKey = getDateKey(value);

  if (messageKey === todayKey) {
    return lang === "ar" ? "اليوم" : "Today";
  }

  const yesterday = new Date(now);

  yesterday.setDate(yesterday.getDate() - 1);

  if (messageKey === getDateKey(yesterday)) {
    return lang === "ar" ? "أمس" : "Yesterday";
  }

  return new Intl.DateTimeFormat(
    lang === "ar" ? "ar-EG" : "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  ).format(value);
}

function CustomerDateSeparator({ date, lang }) {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1 shadow-sm">
        <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500">
          {formatDateSeparator(date, lang)}
        </span>
      </div>
    </div>
  );
}

export default CustomerDateSeparator;