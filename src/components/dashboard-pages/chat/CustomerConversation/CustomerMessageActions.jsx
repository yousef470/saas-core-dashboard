import {
  Reply,
  Smile,
  Copy,
  Check,
  Pencil,
  Trash2,
  Pin,
} from "lucide-react";

function CustomerMessageActions({
  messages = [],
  user,
  lang,
  openActionsMessageId,
  actionsPosition,
  copiedMessageId,
  actionsRef,
  onReply,
  onOpenQuickReactions,
  onCopyMessage,
  onTogglePin,
  onEditMessage,
  onDeleteMessage,
  onClose,
}) {
  if (!openActionsMessageId || !actionsPosition) {
    return null;
  }

  const currentMessage = messages.find(
    (message) =>
      String(message.id) ===
      String(openActionsMessageId),
  );

  if (!currentMessage) {
    return null;
  }

  const isOwnMessage =
    String(currentMessage.senderId) ===
    String(user?.id);

  const isPinned = currentMessage.pinned === true;

  const pinLabel = isPinned
    ? lang === "ar"
      ? "إلغاء التثبيت"
      : "Unpin"
    : lang === "ar"
      ? "تثبيت"
      : "Pin";

  return (
    <div
      ref={actionsRef}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="
        fixed
        z-[99998]
        w-[165px]
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        bg-white
        dark:bg-slate-900
        shadow-2xl
        p-1.5
      "
      style={{
        top: `${actionsPosition.top}px`,
        left: `${actionsPosition.left}px`,
      }}
    >
      {/* REPLY */}

      <button
        type="button"
        onClick={() => {
          onReply?.(currentMessage);
          onClose?.();
        }}
        className="
          w-full
          flex
          items-center
          gap-2.5
          px-3
          py-2
          rounded-xl
          text-xs
          text-slate-700
          dark:text-slate-200
          hover:bg-slate-100
          dark:hover:bg-slate-800
          transition-colors
        "
      >
        <Reply
          size={15}
          className="text-indigo-500 shrink-0"
        />

        <span>
          {lang === "ar" ? "رد" : "Reply"}
        </span>
      </button>

      {/* REACT */}

      <button
        type="button"
        onClick={() =>
          onOpenQuickReactions?.(
            currentMessage.id,
          )
        }
        className="
          w-full
          flex
          items-center
          gap-2.5
          px-3
          py-2
          rounded-xl
          text-xs
          text-slate-700
          dark:text-slate-200
          hover:bg-slate-100
          dark:hover:bg-slate-800
          transition-colors
        "
      >
        <Smile
          size={15}
          className="text-amber-500 shrink-0"
        />

        <span>
          {lang === "ar" ? "تفاعل" : "React"}
        </span>
      </button>

      {/* COPY */}

      {currentMessage.text?.trim() && (
        <button
          type="button"
          onClick={() =>
            onCopyMessage?.(currentMessage)
          }
          className="
            w-full
            flex
            items-center
            gap-2.5
            px-3
            py-2
            rounded-xl
            text-xs
            text-slate-700
            dark:text-slate-200
            hover:bg-slate-100
            dark:hover:bg-slate-800
            transition-colors
          "
        >
          {copiedMessageId === currentMessage.id ? (
            <Check
              size={15}
              className="text-emerald-500 shrink-0"
            />
          ) : (
            <Copy
              size={15}
              className="text-slate-400 shrink-0"
            />
          )}

          <span>
            {copiedMessageId === currentMessage.id
              ? lang === "ar"
                ? "تم النسخ"
                : "Copied"
              : lang === "ar"
                ? "نسخ"
                : "Copy"}
          </span>
        </button>
      )}

      {/* PIN / UNPIN */}

      <button
        type="button"
        onClick={() => {
          onTogglePin?.(currentMessage);
          onClose?.();
        }}
        className="
          w-full
          flex
          items-center
          gap-2.5
          px-3
          py-2
          rounded-xl
          text-xs
          text-slate-700
          dark:text-slate-200
          hover:bg-slate-100
          dark:hover:bg-slate-800
          transition-colors
        "
      >
        <Pin
          size={15}
          className={
            isPinned
              ? "text-indigo-600 dark:text-indigo-400 shrink-0"
              : "text-slate-400 shrink-0"
          }
        />

        <span>{pinLabel}</span>
      </button>

      {/* EDIT / DELETE */}

      {isOwnMessage && (
        <>
          <button
            type="button"
            onClick={() =>
              onEditMessage?.(currentMessage)
            }
            disabled={
              currentMessage.type !== "text" ||
              !currentMessage.text?.trim()
            }
            className="
              w-full
              flex
              items-center
              gap-2.5
              px-3
              py-2
              rounded-xl
              text-xs
              text-slate-700
              dark:text-slate-200
              hover:bg-slate-100
              dark:hover:bg-slate-800
              transition-colors
              disabled:opacity-40
              disabled:cursor-not-allowed
            "
          >
            <Pencil
              size={15}
              className="text-indigo-500 shrink-0"
            />

            <span>
              {lang === "ar" ? "تعديل" : "Edit"}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onDeleteMessage?.(
                currentMessage,
              )
            }
            className="
              w-full
              flex
              items-center
              gap-2.5
              px-3
              py-2
              rounded-xl
              text-xs
              text-red-600
              dark:text-red-400
              hover:bg-red-50
              dark:hover:bg-red-950/30
              transition-colors
            "
          >
            <Trash2
              size={15}
              className="shrink-0"
            />

            <span>
              {lang === "ar" ? "حذف" : "Delete"}
            </span>
          </button>
        </>
      )}
    </div>
  );
}

export default CustomerMessageActions;