function getReplyPreview(replyTo) {
  if (!replyTo) {
    return "";
  }

  if (replyTo.type === "image") {
    return replyTo.attachment?.name || "Image";
  }

  if (replyTo.type === "file") {
    return replyTo.attachment?.name || "File";
  }

  if (replyTo.type === "location") {
    return replyTo.location?.name || "Location";
  }

  return replyTo.text || "Message";
}

function CustomerReplyPreview({
  replyTo,
  user,
  lang,
  isMe,
  onJumpToMessage,
}) {
  if (!replyTo) {
    return null;
  }

  const replySenderIsMe =
    String(replyTo.senderId) === String(user?.id);

  const senderLabel = replySenderIsMe
    ? lang === "ar"
      ? "أنت"
      : "You"
    : lang === "ar"
      ? "رسالة من الموظف"
      : "Message from support";

  const previewText = getReplyPreview(replyTo);

  return (
    <button
      type="button"
      onClick={() => onJumpToMessage?.(replyTo.id)}
      className={`mb-2 w-full text-left px-2.5 py-2 rounded-xl border-l-2 max-w-full min-w-0 transition-colors ${
        isMe
          ? "bg-white/10 border-white/60 hover:bg-white/15"
          : "bg-slate-200/60 dark:bg-slate-900/60 border-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-900"
      }`}
    >
      <p
        className={`text-[9px] font-semibold mb-0.5 ${
          isMe
            ? "text-indigo-100"
            : "text-indigo-500 dark:text-indigo-400"
        }`}
      >
        {senderLabel}
      </p>

      <div
        className={`flex items-center gap-1.5 text-[10px] truncate ${
          isMe
            ? "text-white/80"
            : "text-slate-500 dark:text-slate-400"
        }`}
      >
        {replyTo.type === "image" && <span>🖼️</span>}

        {replyTo.type === "file" && <span>📎</span>}

        {replyTo.type === "location" && <span>📍</span>}

        <span className="truncate">{previewText}</span>
      </div>

      <p
        className={`mt-1 text-[8px] ${
          isMe
            ? "text-indigo-200"
            : "text-slate-400 dark:text-slate-500"
        }`}
      >
        {lang === "ar"
          ? "اضغط للانتقال إلى الرسالة"
          : "Click to jump to message"}
      </p>
    </button>
  );
}

export default CustomerReplyPreview;