import { Fragment } from "react";
import { Users } from "lucide-react";

import CustomerMessageBubble from "./CustomerMessageBubble";
import CustomerDateSeparator from "./CustomerDateSeparator";
import CustomerUnreadDivider from "./CustomerUnreadDivider";

function getDateKey(date) {
  if (!date) {
    return "";
  }

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "";
  }

  return [value.getFullYear(), value.getMonth(), value.getDate()].join("-");
}

function CustomerConversationMessages({
  messages = [],
  user,
  lang,
  messagesEndRef,
  unreadDividerMessageId,
  highlightedMessageId,
  openActionsMessageId,
  copiedMessageId,
  onReply,
  onToggleReaction,
  onOpenActions,
  onPreviewImage,
  onJumpToMessage,
}) {
  if (!Array.isArray(messages) || messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-center">
        <div className="space-y-2 text-slate-400 dark:text-slate-500">
          <Users size={28} className="mx-auto opacity-50" />
        </div>
      </div>
    );
  }

  return (
    <>
      {messages.map((msg, index) => {
        const previousMessage = index > 0 ? messages[index - 1] : null;

        const showDateSeparator =
          !previousMessage ||
          getDateKey(previousMessage.createdAt) !==
            getDateKey(msg.createdAt);

        const showUnreadDivider =
          String(unreadDividerMessageId) === String(msg.id);

        return (
          <Fragment key={msg.id}>
            {showDateSeparator && (
              <CustomerDateSeparator
                date={msg.createdAt}
                lang={lang}
              />
            )}

            {showUnreadDivider && <CustomerUnreadDivider lang={lang} />}

            <CustomerMessageBubble
              message={msg}
              user={user}
              lang={lang}
              highlightedMessageId={highlightedMessageId}
              openActionsMessageId={openActionsMessageId}
              copiedMessageId={copiedMessageId}
              onReply={onReply}
              onToggleReaction={onToggleReaction}
              onOpenActions={onOpenActions}
              onPreviewImage={onPreviewImage}
              onJumpToMessage={onJumpToMessage}
            />
          </Fragment>
        );
      })}

      <div ref={messagesEndRef} />
    </>
  );
}

export default CustomerConversationMessages;