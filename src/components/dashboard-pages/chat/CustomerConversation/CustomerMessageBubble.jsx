import { Pin } from "lucide-react";

import CustomerReplyPreview from "./CustomerReplyPreview";
import CustomerAttachment from "./CustomerAttachment";
import CustomerMessageDeliveryStatus from "../CustomerMessageDeliveryStatus";

function CustomerMessageBubble({
  message,
  user,
  lang,
  highlightedMessageId,
  openActionsMessageId,
  copiedMessageId,
  onToggleReaction,
  onOpenActions,
  onPreviewImage,
  onJumpToMessage,
}) {
  const isMe = String(message.senderId) === String(user?.id);

  const hasText = Boolean(message.text?.trim());

  /*
   * Grouped image support.
   *
   * New:
   * message.attachments = [...]
   *
   * Old:
   * message.attachment = {...}
   */
  const imageAttachments = Array.isArray(message?.attachments)
    ? message.attachments.filter(
        (attachment) => attachment?.url && attachment?.name,
      )
    : message?.type === "image" && message?.attachment?.url
      ? [message.attachment]
      : [];

  const hasImageGroup =
    message?.type === "image" && imageAttachments.length > 0;

  const hasNonImageAttachment =
    Boolean(message?.type === "file" && message?.attachment) ||
    Boolean(message?.type === "location" && message?.location);

  const messageTime = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString(
        lang === "ar" ? "ar-EG" : "en-US",
        {
          hour: "2-digit",
          minute: "2-digit",
        },
      )
    : "";

  const hasReactions =
    Array.isArray(message.reactions) && message.reactions.length > 0;

  const actionsOpen = openActionsMessageId === message.id;

  const isHighlighted = String(highlightedMessageId) === String(message.id);

  /*
   * Open a specific image from the group.
   *
   * We send:
   * - all images
   * - selected image index
   *
   * This lets CustomerImagePreview
   * behave like a gallery.
   */
  const handlePreviewImage = (imageIndex) => {
    if (!imageAttachments.length) {
      return;
    }

    onPreviewImage?.({
      images: imageAttachments.map((image) => ({
        url: image.url,
        name: image.name || "Image",
      })),

      index: imageIndex,
    });
  };

  return (
    <div
      className={`group w-full min-w-0 flex ${
        isMe ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex min-w-0 max-w-[92%] items-center md:max-w-[82%] ${
          isMe ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div
          className={`
            relative
            min-w-0
            max-w-full
            rounded-3xl
            transition-all
            duration-300
            ${
              isHighlighted
                ? "ring-2 ring-indigo-400/70 dark:ring-indigo-500/70 ring-offset-2"
                : ""
            }
          `}
          style={
            isHighlighted
              ? {
                  ringOffsetColor: "var(--bg-main)",
                }
              : undefined
          }
          data-message-bubble-id={message.id}
        >
          {/* MESSAGE BUBBLE */}

          <div
            className={`
              min-w-0
              max-w-full
              overflow-hidden
              rounded-3xl
              px-3.5
              py-2.5
              text-sm
              shadow-sm
              ${isMe ? "rounded-br-none !text-white" : "rounded-bl-none border"}
            `}
            style={
              isMe
                ? {
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                  }
                : {
                    backgroundColor: "var(--bg-card)",
                    color: "var(--text-main)",
                    borderColor: "var(--border-color)",
                  }
            }
          >
            {/* REPLY PREVIEW */}

            {message.replyTo && (
              <CustomerReplyPreview
                replyTo={message.replyTo}
                user={user}
                lang={lang}
                isMe={isMe}
                onJumpToMessage={onJumpToMessage}
              />
            )}

            {/* TEXT / CAPTION */}

            {hasText && (
              <div
                className={`
                  whitespace-pre-wrap
                  break-words
                  ${hasImageGroup ? "mb-2" : ""}
                  ${isMe ? "!text-white" : ""}
                `}
                style={{
                  color: isMe ? "#ffffff" : "var(--text-main)",
                }}
              >
                {message.text}
              </div>
            )}

            {/* GROUPED IMAGES */}

            {hasImageGroup && (
              <div
                className={`
                  overflow-hidden
                  rounded-2xl
                  ${
                    imageAttachments.length === 1
                      ? "max-w-[280px]"
                      : "w-full max-w-[320px]"
                  }
                `}
              >
                <div
                  className={
                    imageAttachments.length === 1
                      ? "grid grid-cols-1"
                      : "grid grid-cols-2 gap-1"
                  }
                >
                  {imageAttachments.map((image, index) => (
                    <button
                      key={`${image.name}-${index}`}
                      type="button"
                      onClick={() => handlePreviewImage(index)}
                      className={`
                          group/image
                          relative
                          block
                          overflow-hidden
                          bg-black/5
                          focus:outline-none
                          ${
                            imageAttachments.length === 1 ? "" : "aspect-square"
                          }
                        `}
                      aria-label={lang === "ar" ? "فتح الصورة" : "Open image"}
                    >
                      <img
                        src={image.url}
                        alt={image.name || `Image ${index + 1}`}
                        className="
                            block
                            h-full
                            w-full
                            object-cover
                            transition-transform
                            duration-300
                            group-hover/image:scale-[1.03]
                          "
                      />

                      {/* HOVER OVERLAY */}

                      <div
                        className="
                            pointer-events-none
                            absolute
                            inset-0
                            bg-black/0
                            transition
                            group-hover/image:bg-black/10
                          "
                      />

                      {/* IMAGE NUMBER */}

                      {imageAttachments.length > 1 && (
                        <div
                          className="
                              absolute
                              bottom-1.5
                              left-1.5
                              flex
                              h-5
                              min-w-5
                              items-center
                              justify-center
                              rounded-md
                              bg-black/65
                              px-1
                              text-[8px]
                              font-semibold
                              text-white
                            "
                        >
                          {index + 1}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* FILE / LOCATION ATTACHMENT */}

            {hasNonImageAttachment && (
              <div className={hasText ? "mt-2" : ""}>
                <CustomerAttachment message={message} isMe={isMe} />
              </div>
            )}

            {/* MESSAGE META */}

            <div
              className="
                mt-1.5
                flex
                items-center
                justify-end
                gap-1.5
              "
            >
              <span
                className="
                  text-[9px]
                "
                style={{
                  color: isMe ? "rgba(255,255,255,.78)" : "var(--text-muted)",
                }}
              >
                {messageTime}
              </span>

              {message.pinned === true && (
                <Pin
                  size={11}
                  style={{
                    color: isMe
                      ? "rgba(255,255,255,.85)"
                      : "var(--primary-color)",
                  }}
                  aria-label={lang === "ar" ? "رسالة مثبتة" : "Pinned message"}
                />
              )}

              {isMe && (
                <CustomerMessageDeliveryStatus message={message} lang={lang} />
              )}
            </div>
          </div>

          {/* EDITED LABEL */}

          {message.edited && hasText && (
            <div
              className={`
                  mt-0.5
                  text-[8px]
                  ${isMe ? "text-right" : "text-left"}
                `}
              style={{
                color: isMe
                  ? "color-mix(in srgb, var(--primary-color) 45%, white)"
                  : "var(--text-muted)",
              }}
            >
              edited
            </div>
          )}

          {/* REACTIONS */}

          {hasReactions && (
            <div
              className={`
                mt-1
                flex
                flex-wrap
                gap-1
                ${isMe ? "justify-end" : "justify-start"}
              `}
            >
              {message.reactions.map((reaction) => {
                const userIds = Array.isArray(reaction.userIds)
                  ? reaction.userIds.map((id) => String(id))
                  : [];

                const currentUserReacted = userIds.includes(String(user?.id));

                return (
                  <button
                    key={reaction.emoji}
                    type="button"
                    onClick={() =>
                      onToggleReaction?.(message.id, reaction.emoji)
                    }
                    className="
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        border
                        px-2
                        py-0.5
                        text-[11px]
                        transition-all
                      "
                    style={{
                      background: currentUserReacted
                        ? "color-mix(in srgb, var(--primary-color) 11%, var(--bg-card))"
                        : "var(--bg-card)",

                      borderColor: currentUserReacted
                        ? "color-mix(in srgb, var(--primary-color) 35%, var(--border-color))"
                        : "var(--border-color)",

                      color: "var(--text-main)",
                    }}
                  >
                    <span
                      className="
                          text-sm
                          leading-none
                        "
                    >
                      {reaction.emoji}
                    </span>

                    <span
                      className="
                          text-[9px]
                          font-semibold
                        "
                      style={{
                        color: "var(--text-muted)",
                      }}
                    >
                      {userIds.length}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* MESSAGE ACTIONS */}

        {onOpenActions && (
          <button
            type="button"
            onClick={(event) => onOpenActions(event, message.id)}
            className="
              mr-2
              ml-2
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center
              rounded-xl
              border
              shadow-sm
              transition-all
              group-hover:opacity-100
              sm:opacity-0
            "
            style={{
              opacity: actionsOpen ? 1 : undefined,

              background: actionsOpen
                ? "color-mix(in srgb, var(--primary-color) 10%, var(--bg-card))"
                : "var(--bg-card)",

              borderColor: actionsOpen
                ? "color-mix(in srgb, var(--primary-color) 35%, var(--border-color))"
                : "var(--border-color)",

              color: actionsOpen ? "var(--primary-color)" : "var(--text-muted)",
            }}
            aria-label="Message actions"
            title="Message actions"
          >
            {copiedMessageId === message.id ? (
              <span
                className="
                  text-sm
                  font-semibold
                  text-emerald-500
                "
              >
                ✓
              </span>
            ) : (
              <span
                className="
                  text-[16px]
                  leading-none
                "
              >
                ⋮
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default CustomerMessageBubble;
