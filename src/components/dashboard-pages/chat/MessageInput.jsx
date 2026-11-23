import {
  Paperclip,
  Send,
  X,
  File,
  Image as ImageIcon,
  MapPin,
  Reply,
  Smile,
  Pencil,
  Plus,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

function MessageInput({
  typedMessage,
  setTypedMessage,
  onSendMessage,
  attachment,
  onAttachmentChange,
  replyTo,
  onCancelReply,
  editingMessage,
  onSaveEdit,
  onCancelEdit,
  onTypingChange,
}) {
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const menuRef = useRef(null);
  const textareaRef = useRef(null);

  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);

  const [showEmojiMenu, setShowEmojiMenu] = useState(false);

  /*
   * Support both:
   * - old single attachment object
   * - new array of attachments
   */
  const attachments = Array.isArray(attachment)
    ? attachment
    : attachment
      ? [attachment]
      : [];

  const imageAttachments = attachments.filter((item) => item?.type === "image");

  const nonImageAttachments = attachments.filter(
    (item) => item?.type !== "image",
  );

  const emojis = [
    "😀",
    "😂",
    "😍",
    "😊",
    "😎",
    "😭",
    "😡",
    "😮",
    "🤔",
    "👍",
    "👎",
    "❤️",
    "🔥",
    "🎉",
    "🙏",
    "👏",
    "✅",
    "⭐",
    "💯",
    "🚀",
    "👀",
    "💡",
    "🙌",
    "🤝",
  ];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowAttachmentMenu(false);
        setShowEmojiMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!editingMessage) {
      return;
    }

    requestAnimationFrame(() => {
      const textarea = textareaRef.current;

      if (!textarea) {
        return;
      }

      textarea.focus();

      const cursorPosition = textarea.value.length;

      textarea.setSelectionRange(cursorPosition, cursorPosition);
    });
  }, [editingMessage]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingMessage) {
      if (!typedMessage?.trim()) {
        return;
      }

      onTypingChange?.(false);
      onSaveEdit?.();

      return;
    }

    if (!typedMessage?.trim() && attachments.length === 0) {
      return;
    }

    onTypingChange?.(false);

    onSendMessage?.();
  };

  const handleAttachmentClick = () => {
    if (editingMessage) {
      return;
    }

    setShowAttachmentMenu((prev) => !prev);
    setShowEmojiMenu(false);
  };

  const handleEmojiClick = () => {
    setShowEmojiMenu((prev) => !prev);
    setShowAttachmentMenu(false);
  };

  const insertEmoji = (emoji) => {
    const textarea = textareaRef.current;

    if (!textarea) {
      setTypedMessage(`${typedMessage || ""}${emoji}`);

      return;
    }

    const value = typedMessage || "";

    const start = textarea.selectionStart ?? value.length;

    const end = textarea.selectionEnd ?? value.length;

    const nextValue = value.slice(0, start) + emoji + value.slice(end);

    setTypedMessage(nextValue);

    setShowEmojiMenu(false);

    requestAnimationFrame(() => {
      textarea.focus();

      const nextCursor = start + emoji.length;

      textarea.setSelectionRange(nextCursor, nextCursor);
    });
  };

  /*
   * IMAGE SELECTION
   *
   * Multiple images are allowed.
   * Maximum 3 MB per image.
   * We keep the existing FileReader/DataURL architecture.
   */
  const handleImageChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    event.target.value = "";

    if (!selectedFiles.length) {
      return;
    }

    const validFiles = selectedFiles.filter((file) => {
      if (file.size > 3 * 1024 * 1024) {
        alert(`${file.name}: Image size must be 3 MB or less.`);

        return false;
      }

      return file.type.startsWith("image/");
    });

    if (!validFiles.length) {
      return;
    }

    let processedCount = 0;

    const newImages = [];

    validFiles.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        newImages.push({
          type: "image",
          name: file.name,
          url: reader.result,
          size: file.size,
          mimeType: file.type,
        });

        processedCount += 1;

        if (processedCount === validFiles.length) {
          const nextAttachments = [...attachments, ...newImages];

          onAttachmentChange?.(nextAttachments);

          setShowAttachmentMenu(false);
        }
      };

      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) {
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be 5 MB or less.");

      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const nextAttachment = {
        type: "file",
        name: file.name,
        url: reader.result,
        size: file.size,
        mimeType: file.type || "application/octet-stream",
      };

      onAttachmentChange?.(nextAttachment);

      setShowAttachmentMenu(false);
    };

    reader.readAsDataURL(file);
  };

  const handleLocationClick = () => {
    if (editingMessage) {
      return;
    }

    if (!navigator.geolocation) {
      alert("Location is not supported by this browser.");

      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onAttachmentChange?.({
          type: "location",
          name: "Current location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setShowAttachmentMenu(false);
      },
      () => {
        alert("Unable to access your location.");
      },
    );
  };

  const removeAttachment = (indexToRemove) => {
    if (attachments.length === 0) {
      return;
    }

    if (attachments.length === 1) {
      onAttachmentChange?.(null);

      return;
    }

    const nextAttachments = attachments.filter(
      (_, index) => index !== indexToRemove,
    );

    onAttachmentChange?.(nextAttachments.length ? nextAttachments : null);
  };

  const formatFileSize = (size) => {
    if (!size) {
      return "";
    }

    const sizeInMB = Number(size) / 1024 / 1024;

    if (sizeInMB < 1) {
      return `${(Number(size) / 1024).toFixed(1)} KB`;
    }

    return `${sizeInMB.toFixed(2)} MB`;
  };

  const getReplyPreview = (message) => {
    if (!message) {
      return "";
    }

    if (message.type === "image") {
      return message.attachment?.name || "Image";
    }

    if (message.type === "file") {
      return message.attachment?.name || "File";
    }

    if (message.type === "location") {
      return message.location?.name || "Location";
    }

    return message.text || "Message";
  };

  const handleCancelEdit = () => {
    onCancelEdit?.();

    setShowAttachmentMenu(false);
    setShowEmojiMenu(false);

    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const canSendMessage = editingMessage
    ? Boolean(typedMessage?.trim())
    : Boolean(typedMessage?.trim() || attachments.length > 0);

  return (
    <div
      className="
        w-full
        min-w-0
      "
      style={{
        background: "var(--bg-card)",
      }}
    >
      <div
        className="
          w-full
          min-w-0
          px-0
          py-2
        "
      >
        {/* EDITING PREVIEW */}

        {editingMessage && (
          <div
            className="
              mb-2.5
              flex
              items-center
              gap-2
              rounded-2xl
              border
              px-3
              py-2
            "
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 7%, var(--bg-card))",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-lg
              "
              style={{
                background:
                  "color-mix(in srgb, var(--primary-color) 14%, transparent)",
                color: "var(--primary-color)",
              }}
            >
              <Pencil size={14} />
            </div>

            <div className="min-w-0 flex-1">
              <p
                className="
                  text-[9px]
                  font-semibold
                "
                style={{
                  color: "var(--primary-color)",
                }}
              >
                Editing message
              </p>

              <p
                className="
                  truncate
                  text-[10px]
                "
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {editingMessage.text || "Message"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCancelEdit}
              className="
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-lg
                transition-colors
              "
              style={{
                color: "var(--text-muted)",
              }}
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* REPLY PREVIEW */}

        {!editingMessage && replyTo && (
          <div
            className="
                mb-2.5
                flex
                items-center
                gap-2
                rounded-2xl
                border
                px-3
                py-2
              "
            style={{
              background:
                "color-mix(in srgb, var(--primary-color) 7%, var(--bg-card))",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="
                  flex
                  h-7
                  w-7
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                "
              style={{
                background:
                  "color-mix(in srgb, var(--primary-color) 14%, transparent)",
                color: "var(--primary-color)",
              }}
            >
              <Reply size={14} />
            </div>

            <div className="min-w-0 flex-1">
              <p
                className="
                    text-[9px]
                    font-semibold
                  "
                style={{
                  color: "var(--primary-color)",
                }}
              >
                Replying to message
              </p>

              <p
                className="
                    truncate
                    text-[10px]
                  "
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {getReplyPreview(replyTo)}
              </p>
            </div>

            <button
              type="button"
              onClick={onCancelReply}
              className="
                  flex
                  h-7
                  w-7
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  transition-colors
                "
              style={{
                color: "var(--text-muted)",
              }}
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* ATTACHMENT PREVIEW */}

        {!editingMessage && attachments.length > 0 && (
          <div className="mb-3 w-full">
            <div
              className="
                  w-full
                  rounded-2xl
                  border
                  p-3
                  shadow-sm
                "
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              {/* PREVIEW HEADER */}

              <div className="mb-2.5 flex items-center justify-between">
                <div className="min-w-0">
                  <p
                    className="
                        text-[10px]
                        font-semibold
                      "
                    style={{
                      color: "var(--text-main)",
                    }}
                  >
                    Attachments
                  </p>

                  <p
                    className="
                        mt-0.5
                        text-[9px]
                      "
                    style={{
                      color: "var(--text-muted)",
                    }}
                  >
                    {attachments.length === 1
                      ? "1 attachment selected"
                      : `${attachments.length} attachments selected`}
                  </p>
                </div>

                {imageAttachments.length > 0 && (
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="
                        inline-flex
                        shrink-0
                        items-center
                        gap-1.5
                        rounded-xl
                        px-2.5
                        py-1.5
                        text-[9px]
                        font-semibold
                        transition
                      "
                    style={{
                      background:
                        "color-mix(in srgb, var(--primary-color) 10%, var(--bg-card))",
                      color: "var(--primary-color)",
                    }}
                  >
                    <Plus size={12} />
                    Add more
                  </button>
                )}
              </div>

              {/* IMAGE PREVIEW */}

              {imageAttachments.length > 0 && (
                <div
                  className="
                      flex
                      w-full
                      gap-2.5
                      overflow-x-auto
                      pb-1
                    "
                >
                  {attachments.map((item, index) => {
                    if (item?.type !== "image") {
                      return null;
                    }

                    const imageNumber =
                      imageAttachments.findIndex((image) => image === item) + 1;

                    return (
                      <div
                        key={`${item?.name}-${index}`}
                        className="
                              relative
                              h-[82px]
                              w-[82px]
                              shrink-0
                              overflow-hidden
                              rounded-xl
                              border
                            "
                        style={{
                          background: "var(--bg-main)",
                          borderColor: "var(--border-color)",
                        }}
                      >
                        {item?.url ? (
                          <img
                            src={item.url}
                            alt={item.name || "Selected image"}
                            className="
                                  block
                                  h-full
                                  w-full
                                  object-cover
                                "
                          />
                        ) : (
                          <div
                            className="
                                  flex
                                  h-full
                                  w-full
                                  items-center
                                  justify-center
                                "
                          >
                            <ImageIcon
                              size={20}
                              style={{
                                color: "var(--text-muted)",
                              }}
                            />
                          </div>
                        )}

                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          className="
                                absolute
                                right-1
                                top-1
                                flex
                                h-6
                                w-6
                                items-center
                                justify-center
                                rounded-full
                                bg-slate-950/80
                                text-white
                                shadow-md
                                transition
                                hover:bg-red-500
                              "
                          aria-label="Remove image"
                          title="Remove image"
                        >
                          <X size={11} />
                        </button>

                        {/* IMAGE NUMBER */}

                        {imageAttachments.length > 1 && (
                          <div
                            className="
                                  absolute
                                  bottom-1
                                  left-1
                                  flex
                                  h-5
                                  min-w-5
                                  items-center
                                  justify-center
                                  rounded-md
                                  bg-slate-950/70
                                  px-1
                                  text-[8px]
                                  font-semibold
                                  text-white
                                "
                          >
                            {imageNumber}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* ADD IMAGE */}

                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="
                        flex
                        h-[82px]
                        w-[82px]
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-dashed
                        transition
                      "
                    style={{
                      background: "var(--bg-main)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-muted)",
                    }}
                    aria-label="Add more images"
                    title="Add more images"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <Plus size={18} />

                      <span className="text-[8px] font-medium">Add</span>
                    </div>
                  </button>
                </div>
              )}

              {/* NON-IMAGE ATTACHMENTS */}

              {nonImageAttachments.length > 0 && (
                <div className="mt-2.5 space-y-2">
                  {attachments.map((item, index) => {
                    if (item?.type === "image") {
                      return null;
                    }

                    return (
                      <div
                        key={`${item?.type}-${item?.name}-${index}`}
                        className="
                              flex
                              items-center
                              gap-2.5
                              rounded-xl
                              border
                              px-2.5
                              py-2
                            "
                        style={{
                          background: "var(--bg-main)",
                          borderColor: "var(--border-color)",
                        }}
                      >
                        {/* ICON */}

                        {item?.type === "location" ? (
                          <div
                            className="
                                  flex
                                  h-9
                                  w-9
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-lg
                                  bg-emerald-500/10
                                  text-emerald-600
                                  dark:text-emerald-400
                                "
                          >
                            <MapPin size={17} />
                          </div>
                        ) : (
                          <div
                            className="
                                  flex
                                  h-9
                                  w-9
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-lg
                                "
                            style={{
                              background: "var(--border-color)",
                              color: "var(--text-muted)",
                            }}
                          >
                            <File size={17} />
                          </div>
                        )}

                        {/* INFO */}

                        <div className="min-w-0 flex-1">
                          <p
                            className="
                                  truncate
                                  text-[10px]
                                  font-semibold
                                "
                            style={{
                              color: "var(--text-main)",
                            }}
                          >
                            {item?.name ||
                              (item?.type === "location"
                                ? "Current location"
                                : "Attachment")}
                          </p>

                          {item?.size ? (
                            <p
                              className="
                                    mt-0.5
                                    text-[8px]
                                  "
                              style={{
                                color: "var(--text-muted)",
                              }}
                            >
                              {formatFileSize(item.size)}
                            </p>
                          ) : null}
                        </div>

                        {/* REMOVE */}

                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          className="
                                flex
                                h-7
                                w-7
                                shrink-0
                                items-center
                                justify-center
                                rounded-lg
                                transition
                                hover:bg-red-500/10
                                hover:text-red-500
                              "
                          style={{
                            color: "var(--text-muted)",
                          }}
                          aria-label="Remove attachment"
                          title="Remove attachment"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* COMPOSER */}

        <form
          onSubmit={handleSubmit}
          className="
            flex
            w-full
            min-w-0
            items-end
            gap-2
          "
        >
          <div
            ref={menuRef}
            className="
              relative
              min-w-0
              flex-1
            "
          >
            {/* ATTACHMENT MENU */}

            {!editingMessage && showAttachmentMenu && (
              <div
                className="
                    absolute
                    bottom-full
                    start-0
                    z-[200]
                    mb-2
                    w-48
                    rounded-2xl
                    border
                    p-1.5
                    shadow-2xl
                  "
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="
                      flex
                      w-full
                      items-center
                      gap-2.5
                      rounded-xl
                      px-3
                      py-2.5
                      text-xs
                      transition-colors
                    "
                  style={{
                    color: "var(--text-main)",
                  }}
                >
                  <ImageIcon
                    size={15}
                    style={{
                      color: "var(--primary-color)",
                    }}
                  />
                  Image
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="
                      flex
                      w-full
                      items-center
                      gap-2.5
                      rounded-xl
                      px-3
                      py-2.5
                      text-xs
                      transition-colors
                    "
                  style={{
                    color: "var(--text-main)",
                  }}
                >
                  <File
                    size={15}
                    style={{
                      color: "var(--text-muted)",
                    }}
                  />
                  File
                </button>

                <button
                  type="button"
                  onClick={handleLocationClick}
                  className="
                      flex
                      w-full
                      items-center
                      gap-2.5
                      rounded-xl
                      px-3
                      py-2.5
                      text-xs
                      transition-colors
                    "
                  style={{
                    color: "var(--text-main)",
                  }}
                >
                  <MapPin
                    size={15}
                    className="
                        text-emerald-500
                      "
                  />
                  Location
                </button>
              </div>
            )}

            {/* EMOJI MENU */}

            {showEmojiMenu && (
              <div
                className="
                  absolute
                  bottom-full
                  end-0
                  z-[200]
                  mb-2
                  w-[270px]
                  rounded-2xl
                  border
                  p-2.5
                  shadow-2xl
                "
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="grid grid-cols-8 gap-1">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => insertEmoji(emoji)}
                      className="
                          flex
                          h-7
                          w-7
                          items-center
                          justify-center
                          rounded-lg
                          text-lg
                          transition-colors
                        "
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* INPUT */}

            <div
              className="
                flex
                items-end
                gap-1.5
                rounded-2xl
                border
                px-2
                py-1.5
                transition-all
              "
              style={{
                background: "var(--bg-main)",
                borderColor: "var(--border-color)",
              }}
            >
              {!editingMessage && (
                <button
                  type="button"
                  onClick={handleAttachmentClick}
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    transition-colors
                  "
                  style={{
                    color: "var(--text-muted)",
                  }}
                >
                  <Paperclip size={18} />
                </button>
              )}

              <button
                type="button"
                onClick={handleEmojiClick}
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  transition-colors
                "
                style={{
                  color: showEmojiMenu
                    ? "var(--primary-color)"
                    : "var(--text-muted)",
                  background: showEmojiMenu
                    ? "rgba(79,70,229,0.10)"
                    : "transparent",
                }}
              >
                <Smile size={18} />
              </button>

              <textarea
                ref={textareaRef}
                value={typedMessage || ""}
                onChange={(event) => {
                  const value = event.target.value;

                  setTypedMessage(value);

                  onTypingChange?.(!editingMessage && Boolean(value.trim()));
                }}
                onBlur={() => {
                  onTypingChange?.(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();

                    handleSubmit(event);
                  }
                }}
                rows={1}
                placeholder={
                  editingMessage ? "Edit message..." : "Type a message..."
                }
                className="
                  h-9
                  max-h-28
                  min-w-0
                  flex-1
                  resize-none
                  overflow-y-auto
                  border-0
                  bg-transparent
                  outline-none
                  leading-9
                  text-sm
                "
                style={{
                  color: "var(--text-main)",
                }}
              />
            </div>

            {/* HIDDEN IMAGE INPUT */}

            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageChange}
            />

            {/* HIDDEN FILE INPUT */}

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* SEND BUTTON */}

          <button
            type="submit"
            disabled={!canSendMessage}
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-2xl
              shadow-sm
              transition-all
              disabled:cursor-not-allowed
            "
            style={{
              backgroundColor: canSendMessage ? "#4f46e5" : "#cbd5e1",

              color: canSendMessage ? "#ffffff" : "#64748b",

              opacity: 1,
            }}
            aria-label={editingMessage ? "Save edited message" : "Send message"}
            title={editingMessage ? "Save" : "Send message"}
          >
            {editingMessage ? <CheckIcon /> : <Send size={17} />}
          </button>
        </form>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default MessageInput;
