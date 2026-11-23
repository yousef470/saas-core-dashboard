import { Users } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import CustomerConversationMessages from "./CustomerConversation/CustomerConversationMessages";
import CustomerMessageActions from "./CustomerConversation/CustomerMessageActions";
import CustomerReactionPicker from "./CustomerConversation/CustomerReactionPicker";
import CustomerDeleteModal from "./CustomerConversation/CustomerDeleteModal";
import CustomerImagePreview from "./CustomerConversation/CustomerImagePreview";
import CustomerPinnedMessages from "./CustomerConversation/CustomerPinnedMessages";

function CustomerConversation({
  chatMessages = [],
  user,
  lang,
  t,
  messagesEndRef,
  onReply,
  onToggleReaction,
  onTogglePin,
  onEditMessage,
  onDeleteMessage,
  unreadDividerMessageId,
  canInteractWithMessages = true,
}) {
  const [previewImage, setPreviewImage] = useState(null);

  const [openActionsMessageId, setOpenActionsMessageId] = useState(null);

  const [openQuickReactionMessageId, setOpenQuickReactionMessageId] =
    useState(null);

  const [openFullReactionMessageId, setOpenFullReactionMessageId] =
    useState(null);

  const [actionsPosition, setActionsPosition] = useState(null);

  const [quickReactionPosition, setQuickReactionPosition] = useState(null);

  const [reactionPickerPosition, setReactionPickerPosition] = useState(null);

  const [copiedMessageId, setCopiedMessageId] = useState(null);

  const [highlightedMessageId, setHighlightedMessageId] = useState(null);

  const [messageToDelete, setMessageToDelete] = useState(null);

  const actionsRef = useRef(null);

  const quickReactionRef = useRef(null);

  const fullReactionPickerRef = useRef(null);

  const messages = useMemo(
    () => (Array.isArray(chatMessages) ? chatMessages : []),
    [chatMessages],
  );

  const pinnedMessages = useMemo(
    () => messages.filter((message) => message?.pinned === true),
    [messages],
  );

  const quickReactionEmojis = ["👍", "❤️", "😂", "😮", "😢"];

  const allReactionEmojis = [
    "😀",
    "😃",
    "😄",
    "😁",
    "😆",
    "😅",
    "😂",
    "🤣",
    "😊",
    "😇",
    "🙂",
    "🙃",
    "😉",
    "😌",
    "😍",
    "🥰",
    "😘",
    "😎",
    "🤩",
    "🥳",
    "😢",
    "😭",
    "😡",
    "😠",
    "😮",
    "😲",
    "😱",
    "🤔",
    "🙄",
    "😴",
    "👍",
    "👎",
    "👏",
    "🙏",
    "🙌",
    "💪",
    "🤝",
    "❤️",
    "🧡",
    "💛",
    "💚",
    "💙",
    "💜",
    "🖤",
    "🤍",
    "❤️‍🔥",
    "🔥",
    "🎉",
    "✅",
    "⭐",
    "💯",
    "🚀",
    "💡",
    "👀",
    "✨",
    "🎯",
  ];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (actionsRef.current && !actionsRef.current.contains(event.target)) {
        setOpenActionsMessageId(null);
        setActionsPosition(null);
      }

      if (
        quickReactionRef.current &&
        !quickReactionRef.current.contains(event.target)
      ) {
        setOpenQuickReactionMessageId(null);
        setQuickReactionPosition(null);
      }

      if (
        fullReactionPickerRef.current &&
        !fullReactionPickerRef.current.contains(event.target)
      ) {
        setOpenFullReactionMessageId(null);
        setReactionPickerPosition(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      setOpenActionsMessageId(null);
      setOpenQuickReactionMessageId(null);
      setOpenFullReactionMessageId(null);
      setMessageToDelete(null);

      setActionsPosition(null);
      setQuickReactionPosition(null);
      setReactionPickerPosition(null);

      /*
       * Close fullscreen image preview.
       *
       * CustomerImagePreview also listens
       * for Escape, but keeping this here
       * makes the parent state deterministic.
       */
      setPreviewImage(null);
    };

    document.addEventListener("mousedown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);

      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const jumpToMessage = (messageId) => {
    if (!messageId) {
      return;
    }

    const element = document.querySelector(
      `[data-message-bubble-id="${CSS.escape(String(messageId))}"]`,
    );

    if (!element) {
      return;
    }

    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setHighlightedMessageId(String(messageId));

    window.setTimeout(() => {
      setHighlightedMessageId((current) =>
        current === String(messageId) ? null : current,
      );
    }, 1800);
  };

  /* ---------------------------------------------------------
   * IMAGE PREVIEW
   * --------------------------------------------------------- */

  const handlePreviewImage = useCallback((preview) => {
    if (!preview) {
      return;
    }

    /*
     * New grouped-image structure:
     *
     * {
     *   images: [...],
     *   index: number
     * }
     */
    if (typeof preview === "object" && Array.isArray(preview.images)) {
      const images = preview.images.filter((image) => image?.url);

      if (!images.length) {
        return;
      }

      const requestedIndex = Number(preview.index);

      const safeIndex = Number.isFinite(requestedIndex)
        ? Math.min(Math.max(requestedIndex, 0), images.length - 1)
        : 0;

      setPreviewImage({
        images,
        index: safeIndex,
      });

      return;
    }

    /*
     * Legacy single-image format.
     */
    if (typeof preview === "string") {
      setPreviewImage({
        images: [
          {
            url: preview,
            name: "Image",
          },
        ],
        index: 0,
      });
    }
  }, []);

  const handleNavigatePreview = useCallback((direction) => {
    setPreviewImage((current) => {
      if (
        !current ||
        !Array.isArray(current.images) ||
        current.images.length <= 1
      ) {
        return current;
      }

      const total = current.images.length;

      const currentIndex = Number(current.index) || 0;

      const nextIndex = (currentIndex + direction + total) % total;

      return {
        ...current,
        index: nextIndex,
      };
    });
  }, []);

  const closeImagePreview = useCallback(() => {
    setPreviewImage(null);
  }, []);

  /* ---------------------------------------------------------
   * ACTIONS
   * --------------------------------------------------------- */

  const openActionsMenu = (event, messageId) => {
    if (!canInteractWithMessages) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const menuWidth = 150;

    const currentMessage = messages.find(
      (message) => String(message.id) === String(messageId),
    );

    const isOwnMessage = String(currentMessage?.senderId) === String(user?.id);

    const menuHeight = isOwnMessage ? 270 : 168;

    let left = rect.left;
    let top = rect.bottom + 8;

    if (left + menuWidth > window.innerWidth - 12) {
      left = window.innerWidth - menuWidth - 12;
    }

    if (left < 12) {
      left = 12;
    }

    if (top + menuHeight > window.innerHeight - 12) {
      top = rect.top - menuHeight - 8;
    }

    if (top < 12) {
      top = 12;
    }

    setOpenQuickReactionMessageId(null);

    setQuickReactionPosition(null);

    setOpenFullReactionMessageId(null);

    setReactionPickerPosition(null);

    setActionsPosition({
      top,
      left,
    });

    setOpenActionsMessageId(messageId);
  };

  const closeActionsMenu = () => {
    setOpenActionsMessageId(null);

    setActionsPosition(null);
  };

  /* ---------------------------------------------------------
   * QUICK REACTIONS
   * --------------------------------------------------------- */

  const openQuickReactions = (messageId) => {
    if (!canInteractWithMessages) {
      return;
    }

    const message = messages.find(
      (item) => String(item.id) === String(messageId),
    );

    if (!message) {
      return;
    }

    const messageElement = document.querySelector(
      `[data-message-bubble-id="${CSS.escape(String(messageId))}"]`,
    );

    if (!messageElement) {
      return;
    }

    const rect = messageElement.getBoundingClientRect();

    const pickerWidth = 190;
    const pickerHeight = 48;
    const gap = 8;

    const viewportCenter = window.innerWidth / 2;

    const messageCenter = rect.left + rect.width / 2;

    const opensRight = messageCenter < viewportCenter;

    let left = opensRight ? rect.right + gap : rect.left - pickerWidth - gap;

    let top = rect.top + rect.height / 2 - pickerHeight / 2;

    if (left + pickerWidth > window.innerWidth - 12) {
      left = rect.left - pickerWidth - gap;
    }

    if (left < 12) {
      left = rect.right + gap;
    }

    if (left < 12) {
      left = 12;
    }

    if (left + pickerWidth > window.innerWidth - 12) {
      left = Math.max(12, window.innerWidth - pickerWidth - 12);
    }

    if (top < 12) {
      top = 12;
    }

    if (top + pickerHeight > window.innerHeight - 12) {
      top = window.innerHeight - pickerHeight - 12;
    }

    closeActionsMenu();

    setOpenFullReactionMessageId(null);

    setReactionPickerPosition(null);

    setQuickReactionPosition({
      top,
      left,
    });

    setOpenQuickReactionMessageId(messageId);
  };

  const closeQuickReactions = () => {
    setOpenQuickReactionMessageId(null);

    setQuickReactionPosition(null);
  };

  /* ---------------------------------------------------------
   * FULL REACTION PICKER
   * --------------------------------------------------------- */

  const openFullReactionPicker = (event, messageId) => {
    if (!canInteractWithMessages) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const pickerWidth = 320;
    const pickerHeight = 190;

    let left = rect.left;

    let top = rect.top - pickerHeight - 10;

    if (left + pickerWidth > window.innerWidth - 12) {
      left = window.innerWidth - pickerWidth - 12;
    }

    if (left < 12) {
      left = 12;
    }

    if (top < 12) {
      top = rect.bottom + 10;

      if (top + pickerHeight > window.innerHeight - 12) {
        top = Math.max(12, window.innerHeight - pickerHeight - 12);
      }
    }

    closeActionsMenu();
    closeQuickReactions();

    setReactionPickerPosition({
      top,
      left,
    });

    setOpenFullReactionMessageId(messageId);
  };

  const closeFullReactionPicker = () => {
    setOpenFullReactionMessageId(null);

    setReactionPickerPosition(null);
  };

  const handleReactionSelect = (messageId, emoji) => {
    if (!canInteractWithMessages) {
      return;
    }

    onToggleReaction?.(messageId, emoji);

    closeQuickReactions();
    closeFullReactionPicker();
  };

  /* ---------------------------------------------------------
   * COPY
   * --------------------------------------------------------- */

  const copyMessage = async (message) => {
    const text = message?.text?.trim();

    if (!text) {
      closeActionsMenu();
      return;
    }

    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(text);

        setCopiedMessageId(message.id);

        window.setTimeout(() => {
          setCopiedMessageId((current) =>
            current === message.id ? null : current,
          );
        }, 1500);

        closeActionsMenu();

        return;
      }
    } catch (error) {
      console.warn("Clipboard API failed:", error);
    }

    try {
      const textarea = document.createElement("textarea");

      textarea.value = text;

      textarea.setAttribute("readonly", "");

      textarea.style.position = "fixed";

      textarea.style.top = "0";
      textarea.style.left = "0";
      textarea.style.width = "1px";
      textarea.style.height = "1px";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";

      document.body.appendChild(textarea);

      textarea.focus();
      textarea.select();

      textarea.setSelectionRange(0, textarea.value.length);

      const copied = document.execCommand("copy");

      textarea.remove();

      if (copied) {
        setCopiedMessageId(message.id);

        window.setTimeout(() => {
          setCopiedMessageId((current) =>
            current === message.id ? null : current,
          );
        }, 1500);
      }
    } catch (error) {
      console.error("Copy failed:", error);
    }

    closeActionsMenu();
  };

  /* ---------------------------------------------------------
   * EDIT
   * --------------------------------------------------------- */

  const handleEditClick = (message) => {
    if (!canInteractWithMessages || !message) {
      return;
    }

    onEditMessage?.(message);

    closeActionsMenu();
  };

  /* ---------------------------------------------------------
   * DELETE
   * --------------------------------------------------------- */

  const handleDeleteClick = (message) => {
    if (!canInteractWithMessages || !message) {
      return;
    }

    setMessageToDelete(message);

    closeActionsMenu();
  };

  const handleConfirmDelete = () => {
    if (!canInteractWithMessages || !messageToDelete) {
      return;
    }

    const message = messageToDelete;

    setMessageToDelete(null);

    onDeleteMessage?.(message);
  };

  const handleCancelDelete = () => {
    setMessageToDelete(null);
  };

  return (
    <>
      <CustomerPinnedMessages
        pinnedMessages={pinnedMessages}
        lang={lang}
        onJumpToMessage={jumpToMessage}
      />

      <div className="flex min-h-full w-full min-w-0 flex-col gap-3 overflow-x-hidden px-1 py-2">
        {messages.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-center">
            <div className="space-y-2 text-slate-400 dark:text-slate-500">
              <Users size={28} className="mx-auto opacity-50" />

              <p className="text-xs">{t.chatPage.noActiveChat}</p>
            </div>
          </div>
        ) : (
          <CustomerConversationMessages
            messages={messages}
            user={user}
            lang={lang}
            messagesEndRef={messagesEndRef}
            unreadDividerMessageId={unreadDividerMessageId}
            highlightedMessageId={highlightedMessageId}
            openActionsMessageId={openActionsMessageId}
            copiedMessageId={copiedMessageId}
            onReply={canInteractWithMessages ? onReply : undefined}
            onToggleReaction={
              canInteractWithMessages ? onToggleReaction : undefined
            }
            onOpenActions={
              canInteractWithMessages ? openActionsMenu : undefined
            }
            onPreviewImage={handlePreviewImage}
            onJumpToMessage={jumpToMessage}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {canInteractWithMessages && (
        <>
          <CustomerMessageActions
            messages={messages}
            user={user}
            lang={lang}
            openActionsMessageId={openActionsMessageId}
            actionsPosition={actionsPosition}
            copiedMessageId={copiedMessageId}
            actionsRef={actionsRef}
            onReply={onReply}
            onOpenQuickReactions={openQuickReactions}
            onCopyMessage={copyMessage}
            onTogglePin={onTogglePin}
            onEditMessage={handleEditClick}
            onDeleteMessage={handleDeleteClick}
            onClose={closeActionsMenu}
          />

          <CustomerReactionPicker
            messages={messages}
            user={user}
            lang={lang}
            openQuickReactionMessageId={openQuickReactionMessageId}
            openFullReactionMessageId={openFullReactionMessageId}
            quickReactionPosition={quickReactionPosition}
            reactionPickerPosition={reactionPickerPosition}
            quickReactionEmojis={quickReactionEmojis}
            allReactionEmojis={allReactionEmojis}
            quickReactionRef={quickReactionRef}
            fullReactionPickerRef={fullReactionPickerRef}
            onReactionSelect={handleReactionSelect}
            onOpenFullReactionPicker={openFullReactionPicker}
            onCloseFullReactionPicker={closeFullReactionPicker}
          />

          <CustomerDeleteModal
            messageToDelete={messageToDelete}
            lang={lang}
            t={t}
            onCancel={handleCancelDelete}
            onConfirm={handleConfirmDelete}
          />
        </>
      )}

      <CustomerImagePreview
        previewImage={previewImage}
        onClose={closeImagePreview}
        onNavigate={handleNavigatePreview}
      />
    </>
  );
}

export default CustomerConversation;
