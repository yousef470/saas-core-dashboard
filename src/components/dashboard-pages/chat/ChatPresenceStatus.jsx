function formatLastSeen(
  lastSeen,
  lang = "en",
) {
  if (!lastSeen) {
    return lang === "ar"
      ? "غير متصل"
      : "Offline";
  }

  const timestamp =
    Number(lastSeen);

  if (!Number.isFinite(timestamp)) {
    return lang === "ar"
      ? "غير متصل"
      : "Offline";
  }

  const diff = Math.max(
    0,
    Date.now() -
      timestamp,
  );

  const seconds = Math.floor(
    diff / 1000,
  );

  if (seconds < 10) {
    return lang === "ar"
      ? "آخر ظهور الآن"
      : "Last seen just now";
  }

  if (seconds < 60) {
    return lang === "ar"
      ? `آخر ظهور منذ ${seconds} ث`
      : `Last seen ${seconds}s ago`;
  }

  const minutes = Math.floor(
    seconds / 60,
  );

  if (minutes < 60) {
    return lang === "ar"
      ? `آخر ظهور منذ ${minutes} د`
      : `Last seen ${minutes}m ago`;
  }

  const hours = Math.floor(
    minutes / 60,
  );

  if (hours < 24) {
    return lang === "ar"
      ? `آخر ظهور منذ ${hours} س`
      : `Last seen ${hours}h ago`;
  }

  const date = new Date(
    timestamp,
  );

  return lang === "ar"
    ? `آخر ظهور ${new Intl.DateTimeFormat(
        "ar-EG",
        {
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
        },
      ).format(date)}`
    : `Last seen ${new Intl.DateTimeFormat(
        "en-US",
        {
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
        },
      ).format(date)}`;
}

function ChatPresenceStatus({
  presence,
  lang = "en",
  className = "",
}) {
  const isOnline =
    presence?.online === true;

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-1.5
        text-[9px]
        font-medium
        ${className}
      `}
      style={{
        color: isOnline
          ? undefined
          : "var(--text-muted)",
      }}
    >
      <span
        className={`
          h-1.5
          w-1.5
          shrink-0
          rounded-full
          ${
            isOnline
              ? "bg-emerald-500"
              : "bg-slate-400 dark:bg-slate-600"
          }
        `}
      />

      {isOnline
        ? (
          <span className="text-emerald-500">
            {lang === "ar"
              ? "متصل"
              : "Online"}
          </span>
        )
        : formatLastSeen(
            presence?.lastSeen,
            lang,
          )}
    </span>
  );
}

export default ChatPresenceStatus;