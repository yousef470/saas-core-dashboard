import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ArrowRight, ArrowLeft } from "lucide-react";

import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import useChatDelivery from "../../hooks/useChatDelivery";

import { getCustomers } from "../../services/crmService";

import {
  getChatUsers,
  getConversation,
  getOrCreateConversation,
  sendMessage,
  markConversationAsRead,
  getConversationUnreadCount,
  toggleMessageReaction,
  editMessage,
  deleteMessage,
  toggleMessagePin,
} from "../../services/chat/chatService";

import SupportHeader from "../../components/portal/support/SupportHeader";
import SupportIntroCard from "../../components/portal/support/SupportIntroCard";
import SupportTeam from "../../components/portal/support/SupportTeam";
import SupportOptions from "../../components/portal/support/SupportOptions";
import SupportHours from "../../components/portal/support/SupportHours";
import SupportContactCTA from "../../components/portal/support/SupportContactCTA";
import SupportConversation from "../../components/portal/support/SupportConversation";

export default function Support() {
  const { lang, t } = useTheme();
  const { user } = useAuth();

  useChatDelivery(user?.id);

  const isArabic = lang === "ar";

  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  const messagesEndRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchMenuRef = useRef(null);

  /* ---------------------------------------------------------
   * STATE
   * --------------------------------------------------------- */

  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const [typedMessage, setTypedMessage] = useState("");

  const [attachment, setAttachment] = useState(null);

  const [replyTo, setReplyTo] = useState(null);

  const [editingMessage, setEditingMessage] = useState(null);

  const [isSending, setIsSending] = useState(false);

  const [supportRefresh, setSupportRefresh] = useState(0);

  const [chatRefresh, setChatRefresh] = useState(0);

  const [unreadDividerMessageId, setUnreadDividerMessageId] = useState(null);

  /* ---------------------------------------------------------
   * SEARCH STATE
   * --------------------------------------------------------- */

  const [showChatSearch, setShowChatSearch] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [searchResultIndex, setSearchResultIndex] = useState(0);

  const [searchHighlightedMessageId, setSearchHighlightedMessageId] =
    useState(null);

  /* ---------------------------------------------------------
   * SUPPORT TEAM
   * --------------------------------------------------------- */

  const supportTeam = useMemo(() => {
    void supportRefresh;

    if (!user?.id) {
      return [];
    }

    const customers = getCustomers();

    const customer =
      customers.find(
        (item) => String(item?.accountUserId || "") === String(user.id),
      ) ||
      customers.find(
        (item) =>
          String(item?.email || "")
            .trim()
            .toLowerCase() ===
          String(user?.email || "")
            .trim()
            .toLowerCase(),
      );

    if (!customer) {
      return [];
    }

    const assignedEmployeeIds = Array.isArray(customer.assignedEmployeeIds)
      ? customer.assignedEmployeeIds
      : [];

    const employeeIds = [
      customer.primaryEmployeeId,
      ...assignedEmployeeIds,
    ].filter(Boolean);

    const uniqueEmployeeIds = [...new Set(employeeIds.map((id) => String(id)))];

    const chatUsers = getChatUsers();

    const ownerUser =
      chatUsers.find((chatUser) => {
        const role = String(chatUser?.role || "").toLowerCase();

        const accountType = String(chatUser?.accountType || "").toLowerCase();

        return role === "owner" || accountType === "owner";
      }) || null;

    const employeeUsers = chatUsers
      .filter((chatUser) => uniqueEmployeeIds.includes(String(chatUser.id)))
      .map((chatUser) => ({
        ...chatUser,
        isOwner: false,
        isPrimary: String(chatUser.id) === String(customer.primaryEmployeeId),
      }));

    const team = [];

    if (ownerUser) {
      team.push({
        ...ownerUser,
        isOwner: true,
        isPrimary: false,
      });
    }

    team.push(...employeeUsers);

    return team.sort((a, b) => {
      if (a.isOwner && !b.isOwner) {
        return -1;
      }

      if (!a.isOwner && b.isOwner) {
        return 1;
      }

      if (a.isPrimary && !b.isPrimary) {
        return -1;
      }

      if (!a.isPrimary && b.isPrimary) {
        return 1;
      }

      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }, [user, supportRefresh]);

  const selectedEmployee = useMemo(() => {
    if (!selectedEmployeeId) {
      return null;
    }

    return (
      supportTeam.find(
        (employee) => String(employee.id) === String(selectedEmployeeId),
      ) || null
    );
  }, [supportTeam, selectedEmployeeId]);

  /* ---------------------------------------------------------
   * CURRENT CONVERSATION
   * --------------------------------------------------------- */

  const selectedConversation = useMemo(() => {
    void chatRefresh;

    if (!user?.id || !selectedEmployeeId) {
      return null;
    }

    return getConversation(user.id, selectedEmployeeId);
  }, [user, selectedEmployeeId, chatRefresh]);

  const chatMessages = useMemo(
    () => selectedConversation?.messages || [],
    [selectedConversation],
  );

  /* ---------------------------------------------------------
   * SEARCH
   * --------------------------------------------------------- */

  const getSearchableText = (message) => {
    const groupedAttachmentNames = Array.isArray(message?.attachments)
      ? message.attachments
          .map((attachment) => attachment?.name || "")
          .join(" ")
      : "";

    return [
      message?.text || "",
      message?.attachment?.name || "",
      groupedAttachmentNames,
      message?.location?.name || "",
    ]
      .join(" ")
      .toLowerCase();
  };

  const searchMatches = useMemo(() => {
    const query = String(searchQuery || "")
      .trim()
      .toLowerCase();

    if (!query) {
      return [];
    }

    return chatMessages.filter((message) =>
      getSearchableText(message).includes(query),
    );
  }, [chatMessages, searchQuery]);

  const safeSearchResultIndex = searchMatches.length
    ? Math.min(searchResultIndex, searchMatches.length - 1)
    : 0;

  const jumpToSearchResult = useCallback(
    (index) => {
      const message = searchMatches[index];

      if (!message?.id) {
        return;
      }

      const messageId = String(message.id);

      setSearchResultIndex(index);

      setSearchHighlightedMessageId(messageId);

      requestAnimationFrame(() => {
        const element = document.querySelector(
          `[data-message-bubble-id="${CSS.escape(messageId)}"]`,
        );

        if (!element) {
          return;
        }

        element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });
    },
    [searchMatches],
  );

  const navigateSearchResult = useCallback(
    (direction) => {
      if (!searchMatches.length) {
        return;
      }

      let nextIndex = safeSearchResultIndex + direction;

      if (nextIndex >= searchMatches.length) {
        nextIndex = 0;
      }

      if (nextIndex < 0) {
        nextIndex = searchMatches.length - 1;
      }

      jumpToSearchResult(nextIndex);
    },
    [searchMatches, safeSearchResultIndex, jumpToSearchResult],
  );

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);

    setSearchResultIndex(0);

    setSearchHighlightedMessageId(null);
  };

  const toggleChatSearch = () => {
    setShowChatSearch((current) => {
      const next = !current;

      if (!next) {
        setSearchQuery("");
        setSearchResultIndex(0);
        setSearchHighlightedMessageId(null);
      }

      return next;
    });

    if (!showChatSearch) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  };

  const closeChatSearch = () => {
    setShowChatSearch(false);
    setSearchQuery("");
    setSearchResultIndex(0);
    setSearchHighlightedMessageId(null);
  };

  /* ---------------------------------------------------------
   * SEARCH OUTSIDE CLICK / KEYBOARD
   * --------------------------------------------------------- */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const target = event.target;

      const clickedTrigger = target?.closest?.(
        '[data-support-search-trigger="true"]',
      );

      if (clickedTrigger) {
        return;
      }

      if (searchMenuRef.current && !searchMenuRef.current.contains(target)) {
        setShowChatSearch(false);
        setSearchQuery("");
        setSearchResultIndex(0);
        setSearchHighlightedMessageId(null);
      }
    };

    const handleKeyDown = (event) => {
      if (!showChatSearch) {
        return;
      }

      if (event.key === "Escape") {
        setShowChatSearch(false);
        setSearchQuery("");
        setSearchResultIndex(0);
        setSearchHighlightedMessageId(null);

        return;
      }

      if (event.key === "Enter" && searchMatches.length) {
        event.preventDefault();

        navigateSearchResult(event.shiftKey ? -1 : 1);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showChatSearch, searchMatches.length, navigateSearchResult]);

  /* ---------------------------------------------------------
   * CHAT / CRM EVENTS
   * --------------------------------------------------------- */

  useEffect(() => {
    const handleChatUpdate = () => {
      setChatRefresh((value) => value + 1);
    };

    const handleCRMUpdate = () => {
      setSupportRefresh((value) => value + 1);
    };

    const handleStorage = (event) => {
      if (event.key === "crm_customers") {
        setSupportRefresh((value) => value + 1);
      }

      if (event.key === "saas_users") {
        setSupportRefresh((value) => value + 1);
      }

      if (event.key === "saas_conversations") {
        setChatRefresh((value) => value + 1);
      }
    };

    window.addEventListener("chat-update", handleChatUpdate);

    window.addEventListener("crm:customers-updated", handleCRMUpdate);

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("chat-update", handleChatUpdate);

      window.removeEventListener("crm:customers-updated", handleCRMUpdate);

      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  /* ---------------------------------------------------------
   * SCROLL
   * --------------------------------------------------------- */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages.length]);

  /* ---------------------------------------------------------
   * SELECT SUPPORT MEMBER
   * --------------------------------------------------------- */

  const handleSelectEmployee = (employeeId) => {
    const existingConversation = user?.id
      ? getConversation(user.id, employeeId)
      : null;

    const firstUnreadMessage = existingConversation?.messages?.find(
      (message) =>
        String(message.senderId) !== String(user?.id) && !message.read,
    );

    setUnreadDividerMessageId(firstUnreadMessage?.id || null);

    setSelectedEmployeeId(employeeId);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);

    setSearchQuery("");

    setSearchResultIndex(0);

    setSearchHighlightedMessageId(null);

    setShowChatSearch(false);

    if (!user?.id) {
      return;
    }

    const conversation = existingConversation;

    if (conversation) {
      const unreadCount = getConversationUnreadCount(conversation.id, user.id);

      if (unreadCount > 0) {
        markConversationAsRead(conversation.id, user.id);
      }
    }

    setChatRefresh((value) => value + 1);
  };

  /* ---------------------------------------------------------
   * BACK TO SUPPORT TEAM
   * --------------------------------------------------------- */

  const handleBackToTeam = () => {
    setSelectedEmployeeId(null);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);

    setIsSending(false);

    setUnreadDividerMessageId(null);

    setShowChatSearch(false);

    setSearchQuery("");

    setSearchResultIndex(0);

    setSearchHighlightedMessageId(null);
  };

  /* ---------------------------------------------------------
   * SEND MESSAGE
   * --------------------------------------------------------- */

  const handleSendMessage = (event) => {
    event?.preventDefault();

    const text = typedMessage.trim();

    if (!user?.id || !selectedEmployee?.id || isSending) {
      return;
    }

    /*
     * MessageInput supports:
     *
     * - old single attachment object
     * - new array of image attachments
     */
    const attachmentsToSend = Array.isArray(attachment)
      ? attachment
      : attachment
        ? [attachment]
        : [];

    if (!text && attachmentsToSend.length === 0) {
      return;
    }

    setIsSending(true);

    const conversation = getOrCreateConversation(user.id, selectedEmployee.id);

    if (!conversation) {
      console.error("Unable to create or find support conversation.");

      setIsSending(false);

      return;
    }

    /* -------------------------------------------------------
     * BUILD ONE MESSAGE
     * ------------------------------------------------------- */

    const imageAttachments = attachmentsToSend.filter(
      (item) => item?.type === "image",
    );

    let messageData;

    /*
     * GROUPED IMAGE MESSAGE
     *
     * All selected images are stored
     * in ONE message.
     */
    if (imageAttachments.length > 0) {
      messageData = {
        type: "image",

        attachments: imageAttachments.map((image) => ({
          name: image.name || "",

          url: image.url || "",

          size: image.size || 0,

          mimeType: image.mimeType || "application/octet-stream",
        })),

        /*
         * Keep first image in the old
         * attachment field for backward
         * compatibility.
         */
        attachment: {
          name: imageAttachments[0]?.name || "",

          url: imageAttachments[0]?.url || "",

          size: imageAttachments[0]?.size || 0,

          mimeType: imageAttachments[0]?.mimeType || "application/octet-stream",
        },

        location: null,

        replyTo: replyTo || null,
      };
    } else {
      /*
       * TEXT / FILE / LOCATION
       *
       * Keep the existing single-message
       * behavior.
       */
      const currentAttachment = attachmentsToSend[0] || null;

      messageData = {
        type: currentAttachment?.type || "text",

        attachment:
          currentAttachment?.type === "file"
            ? {
                name: currentAttachment.name || "",

                url: currentAttachment.url || "",

                size: currentAttachment.size || 0,

                mimeType:
                  currentAttachment.mimeType || "application/octet-stream",
              }
            : null,

        location:
          currentAttachment?.type === "location"
            ? {
                latitude: Number(currentAttachment.latitude),

                longitude: Number(currentAttachment.longitude),

                name: currentAttachment.name || "Current location",
              }
            : null,

        replyTo: replyTo || null,
      };
    }

    /* -------------------------------------------------------
     * SEND ONE MESSAGE
     * ------------------------------------------------------- */

    const result = sendMessage(user.id, selectedEmployee.id, text, messageData);

    if (!result?.success) {
      console.error(result?.message);

      setIsSending(false);

      return;
    }

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setChatRefresh((value) => value + 1);

    setIsSending(false);
  };

  /* ---------------------------------------------------------
   * REPLY
   * --------------------------------------------------------- */

  const handleReplyToMessage = (message) => {
    if (!message) {
      return;
    }

    setReplyTo(message);

    setEditingMessage(null);

    setTypedMessage("");

    setAttachment(null);
  };

  const handleCancelReply = () => {
    setReplyTo(null);
  };

  /* ---------------------------------------------------------
   * REACTIONS
   * --------------------------------------------------------- */

  const handleToggleReaction = (messageId, emoji) => {
    if (!selectedConversation?.id || !user?.id || !messageId || !emoji) {
      return;
    }

    const result = toggleMessageReaction(
      selectedConversation.id,
      messageId,
      user.id,
      emoji,
    );

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatRefresh((value) => value + 1);
  };

  /* ---------------------------------------------------------
   * PIN / UNPIN
   * --------------------------------------------------------- */

  const handleTogglePin = (message) => {
    if (!message || !selectedConversation?.id || !user?.id) {
      return;
    }

    const result = toggleMessagePin(
      selectedConversation.id,
      message.id,
      user.id,
    );

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatRefresh((value) => value + 1);
  };

  /* ---------------------------------------------------------
   * EDIT MESSAGE
   * --------------------------------------------------------- */

  const handleEditMessage = (message) => {
    if (!message || !user?.id) {
      return;
    }

    if (String(message.senderId) !== String(user.id)) {
      return;
    }

    if (message.type !== "text" || !message.text?.trim()) {
      return;
    }

    setEditingMessage(message);

    setTypedMessage(message.text);

    setAttachment(null);

    setReplyTo(null);
  };

  const handleSaveEdit = () => {
    if (!editingMessage || !selectedConversation?.id || !user?.id) {
      return;
    }

    const text = typedMessage.trim();

    if (!text) {
      return;
    }

    const result = editMessage(
      selectedConversation.id,
      editingMessage.id,
      user.id,
      text,
    );

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setEditingMessage(null);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setChatRefresh((value) => value + 1);
  };

  const handleCancelEdit = () => {
    setEditingMessage(null);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);
  };

  /* ---------------------------------------------------------
   * DELETE MESSAGE
   * --------------------------------------------------------- */

  const handleDeleteMessage = (message) => {
    if (!message || !selectedConversation?.id || !user?.id) {
      return;
    }

    if (String(message.senderId) !== String(user.id)) {
      return;
    }

    const result = deleteMessage(selectedConversation.id, message.id, user.id);

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    if (editingMessage?.id === message.id) {
      setEditingMessage(null);

      setTypedMessage("");
    }

    setChatRefresh((value) => value + 1);
  };

  /* ---------------------------------------------------------
   * UNREAD
   * --------------------------------------------------------- */

  const getUnreadCount = (employeeId) => {
    if (!user?.id) {
      return 0;
    }

    const conversation = getConversation(user.id, employeeId);

    if (!conversation) {
      return 0;
    }

    return getConversationUnreadCount(conversation.id, user.id);
  };

  /* ---------------------------------------------------------
   * FULL SCREEN CONVERSATION
   * --------------------------------------------------------- */

  if (selectedEmployee) {
    return (
      <SupportConversation
        selectedEmployee={selectedEmployee}
        chatMessages={chatMessages}
        user={user}
        lang={lang}
        t={t}
        isArabic={isArabic}
        messagesEndRef={messagesEndRef}
        typedMessage={typedMessage}
        setTypedMessage={setTypedMessage}
        attachment={attachment}
        setAttachment={setAttachment}
        replyTo={replyTo}
        onReply={handleReplyToMessage}
        onCancelReply={handleCancelReply}
        editingMessage={editingMessage}
        onSaveEdit={handleSaveEdit}
        onCancelEdit={handleCancelEdit}
        onSendMessage={handleSendMessage}
        unreadDividerMessageId={unreadDividerMessageId}
        onToggleReaction={handleToggleReaction}
        onTogglePin={handleTogglePin}
        onEditMessage={handleEditMessage}
        onDeleteMessage={handleDeleteMessage}
        searchQuery={searchQuery}
        searchMatches={searchMatches}
        safeSearchResultIndex={safeSearchResultIndex}
        searchInputRef={searchInputRef}
        searchMenuRef={searchMenuRef}
        showChatSearch={showChatSearch}
        onToggleChatSearch={toggleChatSearch}
        onCloseChatSearch={closeChatSearch}
        onSearchChange={handleSearchChange}
        onNavigateSearchResult={navigateSearchResult}
        onJumpToSearchResult={jumpToSearchResult}
        searchHighlightedMessageId={searchHighlightedMessageId}
        onBackToTeam={handleBackToTeam}
      />
    );
  }

  /* ---------------------------------------------------------
   * SUPPORT PAGE
   * --------------------------------------------------------- */

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="
        mx-auto
        w-full
        max-w-[1440px]
        space-y-6
        p-4
        sm:p-6
        lg:p-8
      "
    >
      <SupportHeader isArabic={isArabic} />

      <SupportIntroCard isArabic={isArabic} />

      <SupportTeam
        isArabic={isArabic}
        supportTeam={supportTeam}
        selectedEmployeeId={selectedEmployeeId}
        onSelectEmployee={handleSelectEmployee}
        getUnreadCount={getUnreadCount}
      />

      <div
        className="
          grid
          grid-cols-1
          gap-6
          xl:grid-cols-[minmax(0,1fr)_320px]
          xl:items-start
        "
      >
        <SupportOptions
          isArabic={isArabic}
          supportTeam={supportTeam}
          onSelectEmployee={handleSelectEmployee}
        />

        <div
          className="
            space-y-6
          "
        >
          <SupportHours isArabic={isArabic} />

          <SupportContactCTA
            isArabic={isArabic}
            ArrowIcon={ArrowIcon}
            supportTeam={supportTeam}
            onSelectEmployee={handleSelectEmployee}
          />
        </div>
      </div>
    </div>
  );
}
