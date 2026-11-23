import { Pin } from "lucide-react";

function getPinnedPreview(message, lang) {
  if (!message) {
    return "";
  }

  if (message.text?.trim()) {
    return message.text.trim();
  }

  if (message.type === "image") {
    return message.attachment?.name ||
      (lang === "ar" ? "صورة" : "Image");
  }

  if (message.type === "file") {
    return message.attachment?.name ||
      (lang === "ar" ? "ملف" : "File");
  }

  if (message.type === "location") {
    return message.location?.name ||
      (lang === "ar" ? "موقع" : "Location");
  }

  return lang === "ar" ? "رسالة" : "Message";
}

function CustomerPinnedMessages({
  pinnedMessages = [],
  lang,
  onJumpToMessage,
}) {
  if (!Array.isArray(pinnedMessages) || pinnedMessages.length === 0) {
    return null;
  }

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="
        sticky
        top-0
        z-30
        mb-2
        w-full
        rounded-2xl
        border
        border-indigo-200
        bg-indigo-50/95
        px-3
        py-2.5
        shadow-sm
        backdrop-blur-sm
        dark:border-indigo-900/60
        dark:bg-indigo-950/70
      "
    >
      <div className="flex items-center gap-2">
        <div
          className="
            flex
            h-7
            w-7
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-indigo-100
            text-indigo-600
            dark:bg-indigo-900/60
            dark:text-indigo-400
          "
        >
          <Pin size={14} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
            {lang === "ar"
              ? "الرسائل المثبتة"
              : "Pinned messages"}
          </p>

          <div className="mt-1 flex min-w-0 flex-col gap-1">
            {pinnedMessages.map((message) => (
              <button
                key={message.id}
                type="button"
                onClick={() =>
                  onJumpToMessage?.(message.id)
                }
                className="
                  flex
                  min-w-0
                  items-center
                  gap-2
                  rounded-lg
                  px-1.5
                  py-1
                  text-start
                  transition-colors
                  hover:bg-indigo-100
                  dark:hover:bg-indigo-900/50
                "
              >
                <Pin
                  size={11}
                  className="shrink-0 text-indigo-500 dark:text-indigo-400"
                />

                <span className="truncate text-[10px] font-medium text-slate-700 dark:text-slate-200">
                  {getPinnedPreview(message, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {pinnedMessages.length > 1 && (
          <span className="shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-bold text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-300">
            {pinnedMessages.length}
          </span>
        )}
      </div>
    </div>
  );
}

export default CustomerPinnedMessages;