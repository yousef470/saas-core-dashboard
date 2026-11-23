import { Plus, X } from "lucide-react";

function CustomerReactionPicker({
  messages = [],
  user,
  lang,
  openQuickReactionMessageId,
  openFullReactionMessageId,
  quickReactionPosition,
  reactionPickerPosition,
  quickReactionEmojis = [],
  allReactionEmojis = [],
  quickReactionRef,
  fullReactionPickerRef,
  onReactionSelect,
  onOpenFullReactionPicker,
  onCloseFullReactionPicker,
}) {
  const currentQuickMessage = messages.find(
    (item) =>
      String(item.id) ===
      String(openQuickReactionMessageId),
  );

  return (
    <>
      {openQuickReactionMessageId &&
        quickReactionPosition &&
        currentQuickMessage && (
          <div
            ref={quickReactionRef}
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="
              fixed
              z-[99998]
              flex
              items-center
              gap-0.5
              p-1
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-white
              dark:bg-slate-900
              shadow-xl
            "
            style={{
              top: `${quickReactionPosition.top}px`,
              left: `${quickReactionPosition.left}px`,
            }}
          >
            {quickReactionEmojis.map((emoji) => {
              const reaction = Array.isArray(
                currentQuickMessage.reactions,
              )
                ? currentQuickMessage.reactions.find(
                    (item) => item.emoji === emoji,
                  )
                : null;

              const currentUserReacted =
                Array.isArray(reaction?.userIds) &&
                reaction.userIds
                  .map((id) => String(id))
                  .includes(String(user?.id));

              return (
                <button
                  key={emoji}
                  type="button"
                  onClick={() =>
                    onReactionSelect?.(
                      currentQuickMessage.id,
                      emoji,
                    )
                  }
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm transition-all ${
                    currentUserReacted
                      ? "bg-indigo-100 dark:bg-indigo-950/70"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                  title={`React with ${emoji}`}
                >
                  {emoji}
                </button>
              );
            })}

            <button
              type="button"
              onClick={(event) =>
                onOpenFullReactionPicker?.(
                  event,
                  currentQuickMessage.id,
                )
              }
              className="
                w-7
                h-7
                rounded-lg
                flex
                items-center
                justify-center
                bg-slate-100
                dark:bg-slate-800
                text-slate-500
                dark:text-slate-300
                hover:text-indigo-600
                dark:hover:text-indigo-400
                transition-colors
              "
              aria-label="More reactions"
              title="More reactions"
            >
              <Plus size={14} />
            </button>
          </div>
        )}

      {openFullReactionMessageId &&
        reactionPickerPosition && (
          <div
            ref={fullReactionPickerRef}
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="
              fixed
              z-[99999]
              w-[320px]
              max-w-[calc(100vw-24px)]
              p-3
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-white
              dark:bg-slate-900
              shadow-2xl
            "
            style={{
              top: `${reactionPickerPosition.top}px`,
              left: `${reactionPickerPosition.left}px`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Reactions
              </span>

              <button
                type="button"
                onClick={onCloseFullReactionPicker}
                className="
                  w-6
                  h-6
                  rounded-lg
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:text-slate-700
                  dark:hover:text-white
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                  transition-colors
                "
                aria-label="Close reactions"
              >
                <X size={13} />
              </button>
            </div>

            <div className="grid grid-cols-8 sm:grid-cols-10 gap-1">
              {allReactionEmojis.map((emoji, index) => (
                <button
                  key={`${emoji}-${index}`}
                  type="button"
                  onClick={() =>
                    onReactionSelect?.(
                      openFullReactionMessageId,
                      emoji,
                    )
                  }
                  className="
                    w-8
                    h-8
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    text-lg
                    hover:bg-slate-100
                    dark:hover:bg-slate-800
                    active:scale-95
                    transition-all
                  "
                  title={`React with ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}
    </>
  );
}

export default CustomerReactionPicker;