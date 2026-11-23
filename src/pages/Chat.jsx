/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";
import { getPricing } from "../services/pricingService";
import { Users, Crown, User, Target } from "lucide-react";
import useChatDelivery from "../hooks/useChatDelivery";

import {
  getChatUsers,
  getCRMChatUsers,
  getConversation,
  getOrCreateConversation,
  sendMessage,
  sendMessageToConversation,
  markConversationAsRead,
  getConversationUnreadCount,
  getUserConversations,
  deleteConversation,
  getConversations,
  toggleMessageReaction,
  editMessage,
  deleteMessage,
  toggleMessagePin,
} from "../services/chat/chatService";

import {
  getContactMessages,
  addMessageToContact,
  updateContactStatus,
  deleteContactMessage,
} from "../services/chat/contactMessageService";

import ChatHeader from "../components/dashboard-pages/chat/ChatHeader";
import ChatCategories from "../components/dashboard-pages/chat/ChatCategories";
import LeadFilter from "../components/dashboard-pages/chat/LeadFilter";
import ChatList from "../components/dashboard-pages/chat/ChatList";
import ChatWindow from "../components/dashboard-pages/chat/ChatWindow";

const normalizeLeadMessages = (lead) => {
  if (Array.isArray(lead.messages) && lead.messages.length > 0) {
    return lead.messages;
  }

  if (lead.message?.trim()) {
    return [
      {
        id: `${lead.id}-initial`,
        text: lead.message,
        sender: "customer",
        createdAt: lead.createdAt,
      },
    ];
  }

  return [];
};

/* =========================================================
 * ORIGINAL CHAT CONTENT
 * ========================================================= */

function ChatContent() {
  const { lang, t } = useTheme();

  const { user } = useAuth();
  useChatDelivery(user?.id);

  const isRtl = lang === "ar";

  /* ---------------------------------------------------------
   * STATE
   * --------------------------------------------------------- */

  const [activeCategory, setActiveCategory] = useState("team");

  const [searchTerm, setSearchTerm] = useState("");

  const [leadFilter, setLeadFilter] = useState("All");

  const [chatUsers, setChatUsers] = useState([]);

  const [crmCustomers, setCrmCustomers] = useState([]);

  const [conversations, setConversations] = useState([]);

  const [pricingPlans, setPricingPlans] = useState(() => getPricing());

  const [selectedChatId, setSelectedChatId] = useState(null);

  const [customerConversationMode, setCustomerConversationMode] =
    useState("owner");

  const [selectedCustomerEmployeeId, setSelectedCustomerEmployeeId] =
    useState(null);

  const [chatMessages, setChatMessages] = useState([]);

  const [typedMessage, setTypedMessage] = useState("");

  const [leadReply, setLeadReply] = useState("");

  const [attachment, setAttachment] = useState(null);

  const [replyTo, setReplyTo] = useState(null);

  const [editingMessage, setEditingMessage] = useState(null);

  const [unreadDividerMessageId, setUnreadDividerMessageId] = useState(null);

  const [contactMessages, setContactMessages] = useState(() =>
    getContactMessages(),
  );

  const [allConversations, setAllConversations] = useState([]);

  const messagesEndRef = useRef(null);

  /* ---------------------------------------------------------
   * CUSTOMER CHAT ACCESS / VISIBILITY
   * --------------------------------------------------------- */

  const normalizedUserRole = String(user?.role || "").toLowerCase();

  const isPrivilegedCustomerViewer =
    normalizedUserRole === "owner" || normalizedUserRole === "admin";

  const normalizedAccountType = String(user?.accountType || "").toLowerCase();

  const isEmployeeViewer =
    !isPrivilegedCustomerViewer &&
    (normalizedAccountType === "employee" ||
      normalizedUserRole === "editor" ||
      normalizedUserRole === "user");

  const canWriteCustomerChat = isEmployeeViewer;

  const canInteractWithCustomerChat =
    isEmployeeViewer ||
    (normalizedUserRole === "owner" && customerConversationMode === "owner");

  /**
   * Get all employee IDs assigned to a customer.
   */
  const getAssignedEmployeeIds = useCallback(
    (customerId) => {
      const customer = crmCustomers.find(
        (item) =>
          String(item?.accountUserId || item?.id || "") === String(customerId),
      );

      if (!customer) {
        return [];
      }

      const employeeIds = [
        customer.primaryEmployeeId,
        ...(Array.isArray(customer.assignedEmployeeIds)
          ? customer.assignedEmployeeIds
          : []),
      ].filter(Boolean);

      return [...new Set(employeeIds.map((id) => String(id)))];
    },
    [crmCustomers],
  );

  /**
   * Get Owner ID.
   *
   * Owner:
   * - current user is the owner.
   *
   * Admin:
   * - find the owner account from chat users.
   */
  const currentUserId = user?.id;

  const getOwnerId = useCallback(() => {
    if (!currentUserId) {
      return null;
    }

    if (normalizedUserRole === "owner") {
      return String(currentUserId);
    }

    const owner = chatUsers.find((chatUser) => {
      const role = String(chatUser?.role || "").toLowerCase();
      const accountType = String(chatUser?.accountType || "").toLowerCase();

      return role === "owner" || accountType === "owner";
    });

    return owner?.id ? String(owner.id) : null;
  }, [chatUsers, normalizedUserRole, currentUserId]);

  /**
   * Get all conversations belonging to
   * the customer and their assigned employees.
   */
  const getCustomerConversations = useCallback(
    (customerId) => {
      if (!customerId) {
        return [];
      }

      const normalizedCustomerId = String(customerId);

      const assignedEmployeeIds = getAssignedEmployeeIds(customerId);

      if (!assignedEmployeeIds.length) {
        return [];
      }

      return allConversations
        .filter((conversation) => {
          const participants = Array.isArray(conversation?.participants)
            ? conversation.participants.map((id) => String(id))
            : [];

          if (!participants.includes(normalizedCustomerId)) {
            return false;
          }

          const otherParticipant = participants.find(
            (id) => id !== normalizedCustomerId,
          );

          return assignedEmployeeIds.includes(String(otherParticipant || ""));
        })
        .sort(
          (a, b) =>
            new Date(b?.updatedAt || b?.createdAt || 0) -
            new Date(a?.updatedAt || a?.createdAt || 0),
        );
    },
    [allConversations, getAssignedEmployeeIds],
  );

  /**
   * Get Customer <-> Owner conversation.
   *
   * Important:
   * We do NOT create the conversation here.
   */
  const getOwnerCustomerConversation = useCallback(
    (customerId) => {
      const ownerId = getOwnerId();

      if (!customerId || !ownerId) {
        return null;
      }

      return getConversation(customerId, ownerId);
    },
    [getOwnerId],
  );

  /**
   * Get Customer <-> Employee conversation.
   */
  const getEmployeeCustomerConversation = useCallback(
    (customerId, employeeId) => {
      if (!customerId || !employeeId) {
        return null;
      }

      return getConversation(customerId, employeeId);
    },
    [],
  );

  /**
   * Get the default customer conversation.
   *
   * Owner/Admin:
   * - Customer <-> Owner.
   *
   * Employee:
   * - Customer <-> current Employee.
   */
  const getCustomerConversation = useCallback(
    (customerId) => {
      /*
       * Owner/Admin:
       * The default customer conversation
       * is always Customer <-> Owner.
       */
      if (isPrivilegedCustomerViewer) {
        return getOwnerCustomerConversation(customerId);
      }

      /*
       * Employee:
       * Only the private conversation between
       * the current employee and the customer.
       */
      const customerConversations = getCustomerConversations(customerId);

      if (!customerConversations.length) {
        return null;
      }

      return (
        customerConversations.find((conversation) =>
          conversation.participants?.some(
            (id) => String(id) === String(user?.id),
          ),
        ) || null
      );
    },
    [
      isPrivilegedCustomerViewer,
      getOwnerCustomerConversation,
      getCustomerConversations,
      user?.id,
    ],
  );

  /**
   * Get the conversation currently displayed.
   *
   * Employee:
   * - always their own private conversation.
   *
   * Owner/Admin:
   * - Owner Chat by default.
   * - selected Employee Chat when explicitly selected.
   */
  const getSelectedCustomerConversation = useCallback(
    (customerId) => {
      if (!customerId) {
        return null;
      }

      /*
       * Employee:
       * Always use their own private conversation.
       */
      if (isEmployeeViewer) {
        return getCustomerConversation(customerId);
      }

      /*
       * Owner/Admin:
       * Default = Owner Chat.
       */
      if (customerConversationMode === "owner") {
        return getOwnerCustomerConversation(customerId);
      }

      /*
       * Owner/Admin viewing Employee Chat.
       */
      if (
        customerConversationMode === "employee" &&
        selectedCustomerEmployeeId
      ) {
        return getEmployeeCustomerConversation(
          customerId,
          selectedCustomerEmployeeId,
        );
      }

      return getOwnerCustomerConversation(customerId);
    },
    [
      isEmployeeViewer,
      customerConversationMode,
      selectedCustomerEmployeeId,
      getCustomerConversation,
      getOwnerCustomerConversation,
      getEmployeeCustomerConversation,
    ],
  );

  /**
   * Messages visible inside the customer chat.
   */
  const getVisibleCustomerMessages = useCallback(
    (customerId) => {
      if (!customerId) {
        return [];
      }

      /*
       * Employee:
       * Show only their private conversation.
       */
      if (isEmployeeViewer) {
        const conversation = getCustomerConversation(customerId);

        if (!conversation) {
          return [];
        }

        return (conversation.messages || [])
          .map((message) => ({
            ...message,
            _conversationId: conversation.id,
          }))
          .sort(
            (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
          );
      }

      /*
       * Owner/Admin:
       * Show the currently selected conversation:
       * Owner Chat OR selected Employee Chat.
       */
      const conversation = getSelectedCustomerConversation(customerId);

      if (!conversation) {
        return [];
      }

      return (conversation.messages || [])
        .map((message) => ({
          ...message,
          _conversationId: conversation.id,
        }))
        .sort(
          (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
        );
    },
    [
      isEmployeeViewer,
      getCustomerConversation,
      getSelectedCustomerConversation,
    ],
  );

  /* ---------------------------------------------------------
   * LOADERS
   * --------------------------------------------------------- */

  const loadChatUsers = useCallback(() => {
    const users = getChatUsers();

    const currentUserId = user?.id ? String(user.id) : null;

    return users.filter((chatUser) => {
      if (String(chatUser.id) === currentUserId) {
        return false;
      }

      if (String(chatUser.accountType || "").toLowerCase() === "customer") {
        return false;
      }

      return true;
    });
  }, [user]);

  const loadCRMCustomers = useCallback(() => {
    return getCRMChatUsers();
  }, []);

  const loadConversations = useCallback(() => {
    if (!user?.id) {
      return [];
    }

    return getUserConversations(user.id);
  }, [user]);

  const loadAllConversations = useCallback(() => {
    return getConversations();
  }, []);

  /* ---------------------------------------------------------
   * INITIAL LOAD
   * --------------------------------------------------------- */

  useEffect(() => {
    setChatUsers(loadChatUsers());

    setCrmCustomers(loadCRMCustomers());

    setConversations(loadConversations());

    setAllConversations(loadAllConversations());

    setPricingPlans(getPricing());
  }, [
    user?.id,
    loadChatUsers,
    loadCRMCustomers,
    loadConversations,
    loadAllConversations,
  ]);

  /* ---------------------------------------------------------
   * REAL-TIME UPDATE
   * --------------------------------------------------------- */

  useEffect(() => {
    const handleChatUpdate = () => {
      setChatUsers(loadChatUsers());

      setCrmCustomers(loadCRMCustomers());

      setConversations(loadConversations());

      setAllConversations(loadAllConversations());

      setPricingPlans(getPricing());

      setContactMessages(getContactMessages());
    };

    const handleStorage = () => {
      handleChatUpdate();
    };

    window.addEventListener("chat-update", handleChatUpdate);

    window.addEventListener("contact-update", handleChatUpdate);

    window.addEventListener("crm:customers-updated", handleChatUpdate);

    window.addEventListener("pricing-updated", handleChatUpdate);

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("chat-update", handleChatUpdate);

      window.removeEventListener("contact-update", handleChatUpdate);

      window.removeEventListener("crm:customers-updated", handleChatUpdate);

      window.removeEventListener("pricing-updated", handleChatUpdate);

      window.removeEventListener("storage", handleStorage);
    };
  }, [
    selectedChatId,
    activeCategory,
    user?.id,
    loadChatUsers,
    loadCRMCustomers,
    loadConversations,
    loadAllConversations,
  ]);

  /* ---------------------------------------------------------
   * LEADS
   * --------------------------------------------------------- */

  const leadsChats = useMemo(() => {
    return [...contactMessages]
      .sort(
        (a, b) =>
          new Date(b.lastMessageAt || b.updatedAt || b.createdAt) -
          new Date(a.lastMessageAt || a.updatedAt || a.createdAt),
      )
      .map((msg) => ({
        id: msg.id,
        name: msg.name,
        email: msg.email,
        message: msg.message,
        messages: normalizeLeadMessages(msg),
        createdAt: msg.createdAt,
        lastMessage: msg.lastMessage || msg.message,
        lastMessageAt: msg.lastMessageAt || msg.createdAt,
        unread: msg.unread ?? 1,
        status: msg.status || "New Lead",
      }));
  }, [contactMessages]);

  /* ---------------------------------------------------------
   * TEAM CHATS
   * --------------------------------------------------------- */

  const customerChats = useMemo(() => {
    return chatUsers
      .map((chatUser) => {
        const conversation = conversations.find((item) =>
          item.participants?.includes(String(chatUser.id)),
        );

        const lastMessage =
          conversation?.messages?.[conversation.messages.length - 1] || null;

        const unread = conversation
          ? getConversationUnreadCount(conversation.id, user?.id)
          : 0;

        return {
          id: chatUser.id,
          name: chatUser.name,
          email: chatUser.email,
          role: chatUser.role,
          status: chatUser.status,
          avatar: chatUser.avatar,
          online: false,
          conversationId: conversation?.id || null,
          messages: conversation?.messages || [],
          lastMessage: lastMessage?.text || "",
          lastMessageAt:
            lastMessage?.createdAt || conversation?.updatedAt || null,
          unread,
        };
      })
      .sort((a, b) => {
        if (!a.lastMessageAt) {
          return 1;
        }

        if (!b.lastMessageAt) {
          return -1;
        }

        return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
      });
  }, [chatUsers, conversations, user?.id]);

  /* ---------------------------------------------------------
   * CRM CUSTOMER CHATS
   * --------------------------------------------------------- */

  const crmChats = useMemo(() => {
    return crmCustomers
      .filter(
        (customer) => String(customer.status || "").toLowerCase() === "active",
      )
      .filter((customer) => {
        if (isPrivilegedCustomerViewer) {
          return true;
        }

        return getAssignedEmployeeIds(
          customer.accountUserId || customer.id,
        ).includes(String(user?.id));
      })
      .map((customer) => {
        const chatUserId = String(customer.accountUserId || customer.id);

        /*
         * All private employee conversations.
         */
        const employeeConversations = getCustomerConversations(chatUserId);

        /*
         * Owner conversation is separate.
         */
        const ownerConversation = isPrivilegedCustomerViewer
          ? getOwnerCustomerConversation(chatUserId)
          : null;

        /*
         * Combine all existing conversations
         * only for customer-list metadata.
         */
        const allCustomerConversations = [
          ...employeeConversations,
          ...(ownerConversation ? [ownerConversation] : []),
        ];

        const uniqueCustomerConversations = [
          ...new Map(
            allCustomerConversations.map((conversation) => [
              conversation.id,
              conversation,
            ]),
          ).values(),
        ];

        /*
         * Last message across all private conversations.
         *
         * This is ONLY for the customer list preview.
         */
        const allMessages = uniqueCustomerConversations.flatMap(
          (conversation) => conversation.messages || [],
        );

        const sortedMessages = [...allMessages].sort(
          (a, b) => new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0),
        );

        const lastMessage = sortedMessages[0] || null;

        /*
         * Unread count across all conversations
         * belonging to this customer.
         */
        const unread = uniqueCustomerConversations.reduce(
          (total, currentConversation) =>
            total +
            getConversationUnreadCount(currentConversation.id, user?.id),
          0,
        );

        /*
         * The conversation that should be displayed
         * when the customer is opened.
         */
        const selectedConversation =
          getSelectedCustomerConversation(chatUserId);

        const visibleMessages = getVisibleCustomerMessages(chatUserId);

        return {
          id: customer.accountUserId || customer.id,

          crmCustomerId: customer.id,

          name: customer.name || customer.fullName,

          email: customer.email,

          company: customer.company,

          plan: customer.plan,

          planId: customer.planId,

          avatar: customer.avatar,

          role: "customer",

          type: "customer",

          status: customer.status,

          online: false,

          conversationId: selectedConversation?.id || null,

          messages: visibleMessages,

          lastMessage: lastMessage?.text || "",

          lastMessageAt: lastMessage?.createdAt || null,

          unread,
        };
      })
      .sort((a, b) => {
        if (!a.lastMessageAt) {
          return 1;
        }

        if (!b.lastMessageAt) {
          return -1;
        }

        return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
      });
  }, [
    crmCustomers,
    user?.id,
    isPrivilegedCustomerViewer,
    getAssignedEmployeeIds,
    getCustomerConversations,
    getSelectedCustomerConversation,
    getOwnerCustomerConversation,
    getVisibleCustomerMessages,
  ]);

  /* ---------------------------------------------------------
   * FILTERED CHATS
   * --------------------------------------------------------- */

  const filteredChats = useMemo(() => {
    const search = searchTerm.toLowerCase();

    if (activeCategory === "leads") {
      return leadsChats.filter((lead) => {
        const matchesSearch =
          lead.name?.toLowerCase().includes(search) ||
          lead.email?.toLowerCase().includes(search);

        const matchesStatus =
          leadFilter === "All" || lead.status === leadFilter;

        return matchesSearch && matchesStatus;
      });
    }

    if (activeCategory === "premium") {
      return crmChats
        .filter((customer) => {
          const plan = pricingPlans.find(
            (item) => item.id === customer.plan || item.id === customer.planId,
          );

          return plan?.premium === true;
        })
        .filter((chat) => {
          return (
            chat.name?.toLowerCase().includes(search) ||
            chat.email?.toLowerCase().includes(search)
          );
        });
    }

    if (activeCategory === "free") {
      return crmChats
        .filter((customer) => {
          const plan = pricingPlans.find(
            (item) => item.id === customer.plan || item.id === customer.planId,
          );

          return plan?.premium !== true;
        })
        .filter((chat) => {
          return (
            chat.name?.toLowerCase().includes(search) ||
            chat.email?.toLowerCase().includes(search)
          );
        });
    }

    return customerChats.filter((chat) => {
      return (
        chat.name?.toLowerCase().includes(search) ||
        chat.email?.toLowerCase().includes(search)
      );
    });
  }, [
    activeCategory,
    leadsChats,
    customerChats,
    crmChats,
    pricingPlans,
    searchTerm,
    leadFilter,
  ]);

  /* ---------------------------------------------------------
   * SELECTED CHAT
   * --------------------------------------------------------- */

  const selectedChat = useMemo(() => {
    if (!selectedChatId) {
      return null;
    }

    return (
      filteredChats.find(
        (chat) => String(chat.id) === String(selectedChatId),
      ) || null
    );
  }, [filteredChats, selectedChatId]);

  const currentSelectedChatId = selectedChat?.id;

  const customerEmployeeChats = useMemo(() => {
    if (!selectedChat || !isPrivilegedCustomerViewer) {
      return [];
    }

    const employeeIds = getAssignedEmployeeIds(selectedChat.id);

    return employeeIds
      .map((employeeId) => {
        const employee = chatUsers.find(
          (chatUser) => String(chatUser.id) === String(employeeId),
        );

        if (!employee) {
          return null;
        }

        const conversation = getEmployeeCustomerConversation(
          selectedChat.id,
          employee.id,
        );

        return {
          id: String(employee.id),
          name: employee.name || "",
          email: employee.email || "",
          avatar: employee.avatar || "",
          isPrimary:
            String(employee.id) ===
            String(
              crmCustomers.find(
                (customer) =>
                  String(customer.accountUserId || customer.id) ===
                  String(selectedChat.id),
              )?.primaryEmployeeId,
            ),
          conversationId: conversation?.id || null,
          hasConversation: Boolean(conversation),
        };
      })
      .filter(Boolean);
  }, [
    selectedChat,
    isPrivilegedCustomerViewer,
    getAssignedEmployeeIds,
    chatUsers,
    getEmployeeCustomerConversation,
    crmCustomers,
  ]);

  /* ---------------------------------------------------------
   * LOAD SELECTED CONVERSATION
   * --------------------------------------------------------- */

  useEffect(() => {
    if (activeCategory === "leads" || !currentSelectedChatId || !user?.id) {
      return;
    }

    if (activeCategory === "team") {
      const conversation = getOrCreateConversation(
        user.id,
        currentSelectedChatId,
      );

      const messages = conversation?.messages || [];

      setChatMessages(messages);

      const hasUnreadMessages = messages.some(
        (message) =>
          String(message.senderId) !== String(user.id) && !message.read,
      );

      if (
        conversation?.participants?.includes(String(user.id)) &&
        hasUnreadMessages
      ) {
        markConversationAsRead(conversation.id, user.id);

        setConversations(getUserConversations(user.id));
      }

      return;
    }

    if (activeCategory === "premium" || activeCategory === "free") {
      const conversation = getSelectedCustomerConversation(
        currentSelectedChatId,
      );

      const visibleMessages = getVisibleCustomerMessages(currentSelectedChatId);

      setChatMessages(visibleMessages);

      /*
       * Only the currently displayed
       * conversation can be marked as read.
       */
      if (
        conversation &&
        conversation.participants?.includes(String(user.id))
      ) {
        const hasUnreadMessages = conversation.messages?.some(
          (message) =>
            String(message.senderId) !== String(user.id) && !message.read,
        );

        if (hasUnreadMessages) {
          markConversationAsRead(conversation.id, user.id);

          setConversations(getUserConversations(user.id));
        }
      }
    }
  }, [
    currentSelectedChatId,
    activeCategory,
    user?.id,
    allConversations,
    getSelectedCustomerConversation,
    getVisibleCustomerMessages,
  ]);

  /* ---------------------------------------------------------
   * AUTO SCROLL
   * --------------------------------------------------------- */

  useEffect(() => {
    if (!selectedChat) {
      return;
    }

    const endElement = messagesEndRef.current;

    if (!endElement) {
      return;
    }

    const scrollContainer = endElement.parentElement?.parentElement;

    if (!scrollContainer) {
      return;
    }

    scrollContainer.scrollTo({
      top: scrollContainer.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages, selectedChat]);

  /* ---------------------------------------------------------
   * SEND MESSAGE
   * --------------------------------------------------------- */

  const handleSendMessage = (e) => {
    e?.preventDefault();

    const text = typedMessage.trim();

    if (!selectedChat || !user?.id || activeCategory === "leads") {
      return;
    }

    if (
      (activeCategory === "premium" || activeCategory === "free") &&
      !canWriteCustomerChat &&
      !isPrivilegedCustomerViewer
    ) {
      return;
    }

    /*
     * Normalize attachment.
     *
     * MessageInput supports:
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

    let conversation = null;

    /* -------------------------------------------------------
     * CUSTOMER CONVERSATION RESOLUTION
     * ------------------------------------------------------- */

    if (activeCategory === "premium" || activeCategory === "free") {
      conversation = getSelectedCustomerConversation(selectedChat.id);

      /*
       * Employee:
       * Create their private customer conversation
       * when they send for the first time.
       */
      if (!conversation && isEmployeeViewer) {
        conversation = getOrCreateConversation(user.id, selectedChat.id);
      }

      /*
       * Owner/Admin:
       * Create Customer <-> Owner conversation
       * when Owner/Admin sends the first message.
       */
      if (
        !conversation &&
        isPrivilegedCustomerViewer &&
        customerConversationMode === "owner"
      ) {
        const ownerId = getOwnerId();

        if (ownerId) {
          conversation = getOrCreateConversation(selectedChat.id, ownerId);
        }
      }

      /*
       * Owner/Admin viewing Employee Chat:
       * Never create an employee conversation.
       * It must already exist.
       */
      if (
        !conversation &&
        isPrivilegedCustomerViewer &&
        customerConversationMode === "employee"
      ) {
        console.error("Employee conversation not found.");

        return;
      }

      if (!conversation) {
        console.error("Customer conversation not found.");

        return;
      }
    }

    /* -------------------------------------------------------
     * BUILD ONE MESSAGE
     * ------------------------------------------------------- */

    let messageData;

    /*
     * MULTIPLE / SINGLE IMAGE GROUP
     *
     * All selected images are stored
     * inside ONE message.
     */
    const imageAttachments = attachmentsToSend.filter(
      (item) => item?.type === "image",
    );

    if (imageAttachments.length > 0) {
      messageData = {
        type: "image",

        /*
         * Grouped images.
         */
        attachments: imageAttachments.map((image) => ({
          name: image.name || "",

          url: image.url || "",

          size: image.size || 0,

          mimeType: image.mimeType || "application/octet-stream",
        })),

        /*
         * Keep the first image in the old
         * attachment field as backward compatibility.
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
       * No images.
       *
       * Keep the existing behavior for:
       * - text
       * - file
       * - location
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

    let result = null;

    /*
     * Team chat.
     */
    if (activeCategory === "team") {
      result = sendMessage(user.id, selectedChat.id, text, messageData);
    }

    /*
     * Customer chat.
     */
    if (activeCategory === "premium" || activeCategory === "free") {
      result = sendMessageToConversation(
        conversation.id,
        user.id,
        text,
        messageData,
      );
    }

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    /* -------------------------------------------------------
     * UPDATE UI
     * ------------------------------------------------------- */

    if (activeCategory === "premium" || activeCategory === "free") {
      const updatedConversation = result.conversation;

      const updatedMessages = (updatedConversation?.messages || [])
        .map((message) => ({
          ...message,

          _conversationId: updatedConversation.id,
        }))
        .sort(
          (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
        );

      setChatMessages(updatedMessages);
    } else {
      setChatMessages(result.conversation?.messages || []);
    }

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setAllConversations(getConversations());

    setConversations(getUserConversations(user.id));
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
  };

  const handleCancelReply = () => {
    setReplyTo(null);
  };

  /* ---------------------------------------------------------
   * REACTIONS
   * --------------------------------------------------------- */

  const handleToggleReaction = (messageId, emoji) => {
    if (!selectedChat || !user?.id || !messageId || !emoji) {
      return;
    }

    let conversationId = null;

    if (activeCategory === "team") {
      const conversation = getConversation(user.id, selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (activeCategory === "premium" || activeCategory === "free") {
      const conversation = getSelectedCustomerConversation(selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (!conversationId) {
      return;
    }

    const result = toggleMessageReaction(
      conversationId,
      messageId,
      user.id,
      emoji,
    );

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatMessages(result.conversation.messages || []);

    setAllConversations(getConversations());

    setConversations(getUserConversations(user.id));
  };

  /* ---------------------------------------------------------
   * PIN MESSAGE
   * --------------------------------------------------------- */

  const handleTogglePin = (message) => {
    if (!message || !selectedChat || !user?.id) {
      return;
    }

    let conversationId = null;

    if (activeCategory === "team") {
      const conversation = getConversation(user.id, selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (activeCategory === "premium" || activeCategory === "free") {
      const conversation = getSelectedCustomerConversation(selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (!conversationId) {
      console.error("Conversation not found.");

      return;
    }

    const result = toggleMessagePin(conversationId, message.id, user.id);

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatMessages(result.conversation.messages || []);

    setAllConversations(getConversations());

    setConversations(getUserConversations(user.id));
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
    if (!editingMessage || !selectedChat || !user?.id) {
      return;
    }

    const text = typedMessage.trim();

    if (!text) {
      return;
    }

    let conversationId = null;

    if (activeCategory === "team") {
      const conversation = getConversation(user.id, selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (activeCategory === "premium" || activeCategory === "free") {
      if (!canWriteCustomerChat && !isPrivilegedCustomerViewer) {
        return;
      }

      const conversation = getSelectedCustomerConversation(selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (!conversationId) {
      console.error("Conversation not found.");

      return;
    }

    const result = editMessage(
      conversationId,
      editingMessage.id,
      user.id,
      text,
    );

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatMessages(result.conversation.messages || []);

    setAllConversations(getConversations());

    setConversations(getUserConversations(user.id));

    setEditingMessage(null);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);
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
    if (!message || !selectedChat || !user?.id) {
      return;
    }

    if (String(message.senderId) !== String(user.id)) {
      return;
    }

    let conversationId = null;

    if (activeCategory === "team") {
      const conversation = getConversation(user.id, selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (activeCategory === "premium" || activeCategory === "free") {
      if (!canWriteCustomerChat && !isPrivilegedCustomerViewer) {
        return;
      }

      const conversation = getSelectedCustomerConversation(selectedChat.id);

      conversationId = conversation?.id || null;
    }

    if (!conversationId) {
      console.error("Conversation not found.");

      return;
    }

    const result = deleteMessage(conversationId, message.id, user.id);

    if (!result?.success) {
      console.error(result?.message);

      return;
    }

    setChatMessages(result.conversation.messages || []);

    setAllConversations(getConversations());

    setConversations(getUserConversations(user.id));

    if (editingMessage?.id === message.id) {
      setEditingMessage(null);

      setTypedMessage("");
    }
  };

  /* ---------------------------------------------------------
   * LEAD HANDLERS
   * --------------------------------------------------------- */

  const handleSendLeadReply = (e) => {
    e.preventDefault();

    const text = leadReply.trim();

    if (!text || !selectedChat || activeCategory !== "leads") {
      return;
    }

    const updatedLeads = addMessageToContact(selectedChat.id, {
      text,
      sender: "admin",
    });

    setContactMessages(updatedLeads);

    setLeadReply("");
  };

  /* ---------------------------------------------------------
   * NAVIGATION
   * --------------------------------------------------------- */

  const handleCategoryChange = (category) => {
    setActiveCategory(category);

    setSelectedChatId(null);

    setCustomerConversationMode("owner");

    setSelectedCustomerEmployeeId(null);

    setChatMessages([]);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);

    setUnreadDividerMessageId(null);
  };

  const handleSelectChat = (chatId) => {
    const selected = filteredChats.find(
      (chat) => String(chat.id) === String(chatId),
    );

    const firstUnreadMessage = selected?.messages?.find(
      (message) =>
        String(message.senderId) !== String(user?.id) && !message.read,
    );

    setUnreadDividerMessageId(firstUnreadMessage?.id || null);

    setSelectedChatId(chatId);

    /*
     * Every newly opened customer
     * starts from Owner Chat.
     */
    setCustomerConversationMode("owner");

    setSelectedCustomerEmployeeId(null);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);
  };

  const handleSelectCustomerConversation = (mode, employeeId = null) => {
    if (!isPrivilegedCustomerViewer || !selectedChat) {
      return;
    }

    let conversation = null;

    if (mode === "owner") {
      conversation = getOwnerCustomerConversation(selectedChat.id);
    }

    if (mode === "employee" && employeeId) {
      const isAssignedEmployee = customerEmployeeChats.some(
        (employee) => String(employee.id) === String(employeeId),
      );

      if (!isAssignedEmployee) {
        return;
      }

      conversation = getEmployeeCustomerConversation(
        selectedChat.id,
        employeeId,
      );
    }

    const firstUnreadMessage = conversation?.messages?.find(
      (message) =>
        String(message.senderId) !== String(user?.id) && !message.read,
    );

    setUnreadDividerMessageId(firstUnreadMessage?.id || null);

    setCustomerConversationMode(mode);

    setSelectedCustomerEmployeeId(
      mode === "employee" ? String(employeeId) : null,
    );

    setChatMessages(conversation?.messages || []);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);
  };

  /* ---------------------------------------------------------
   * DELETE CONVERSATION
   * --------------------------------------------------------- */

  const handleDeleteConversation = () => {
    if (activeCategory === "leads" || !selectedChat || !user?.id) {
      return;
    }

    const conversation =
      activeCategory === "team"
        ? getConversation(user.id, selectedChat.id)
        : getSelectedCustomerConversation(selectedChat.id);

    if (!conversation) {
      return;
    }

    const confirmed = window.confirm(t.chatPage.confirmDelete);

    if (!confirmed) {
      return;
    }

    deleteConversation(conversation.id);

    setSelectedChatId(null);

    setCustomerConversationMode("owner");

    setSelectedCustomerEmployeeId(null);

    setChatMessages([]);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);

    setConversations(getUserConversations(user.id));
  };

  const handleDeleteLead = () => {
    if (!selectedChat || activeCategory !== "leads") {
      return;
    }

    if (!window.confirm(t.chatPage.confirmDelete)) {
      return;
    }

    const updated = deleteContactMessage(selectedChat.id);

    setContactMessages(updated);

    setSelectedChatId(null);

    setCustomerConversationMode("owner");

    setSelectedCustomerEmployeeId(null);

    setChatMessages([]);

    setTypedMessage("");

    setAttachment(null);

    setReplyTo(null);

    setEditingMessage(null);
  };

  /* ---------------------------------------------------------
   * CATEGORIES
   * --------------------------------------------------------- */

  const categories = [
    {
      id: "team",
      label: t.chatPage.categories.team,
      icon: Users,
    },

    {
      id: "premium",
      label: t.chatPage.categories.premium,
      icon: Crown,
    },

    {
      id: "free",
      label: t.chatPage.categories.free,
      icon: User,
    },

    {
      id: "leads",
      label: `${t.chatPage.categories.leads} (${leadsChats.length})`,
      icon: Target,
    },
  ];

  /* ---------------------------------------------------------
   * RENDER
   * --------------------------------------------------------- */

  const showConversation = Boolean(selectedChat);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="flex flex-col h-full min-h-0 w-full min-w-0 overflow-x-hidden text-slate-900 dark:text-slate-100"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {!showConversation && (
        <div className="shrink-0 mb-4 px-1">
          <ChatHeader
            title={t.chatPage.title || "Chat"}
            subtitle={t.chatPage.subtitle || "Manage your conversations"}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            searchPlaceholder={t.chatPage.searchPlaceholder || "Search..."}
            isRtl={isRtl}
            t={t}
          />
        </div>
      )}

      <div className="flex-1 min-h-0 w-full min-w-0 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
        {!showConversation ? (
          <div className="h-full min-h-0 min-w-0 flex flex-col">
            <div className="shrink-0 min-w-0 px-4 sm:px-6 lg:px-8 pt-4 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="w-full min-w-0">
                <ChatCategories
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategoryChange={handleCategoryChange}
                />

                {activeCategory === "leads" && (
                  <div className="mt-3 max-w-md">
                    <LeadFilter
                      value={leadFilter}
                      onChange={setLeadFilter}
                      t={t}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden custom-scrollbar px-4 sm:px-6 lg:px-10 py-5">
              <div className="w-full max-w-5xl mx-auto min-w-0">
                <ChatList
                  chats={filteredChats}
                  selectedChat={selectedChat}
                  onSelectChat={handleSelectChat}
                  lang={lang}
                  isRtl={isRtl}
                  t={t}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full min-h-0 min-w-0 flex flex-col overflow-hidden">
            <div className="flex-1 min-h-0 min-w-0 overflow-hidden">
              <ChatWindow
                selectedChat={selectedChat}
                activeCategory={activeCategory}
                chatMessages={chatMessages}
                user={user}
                lang={lang}
                t={t}
                leadReply={leadReply}
                setLeadReply={setLeadReply}
                typedMessage={typedMessage}
                setTypedMessage={setTypedMessage}
                attachment={attachment}
                onAttachmentChange={setAttachment}
                replyTo={replyTo}
                onReplyToMessage={handleReplyToMessage}
                onCancelReply={handleCancelReply}
                onToggleReaction={handleToggleReaction}
                onTogglePin={handleTogglePin}
                onEditMessage={handleEditMessage}
                onDeleteMessage={handleDeleteMessage}
                editingMessage={editingMessage}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={handleCancelEdit}
                canInteractWithCustomerChat={canInteractWithCustomerChat}
                isPrivilegedCustomerViewer={isPrivilegedCustomerViewer}
                customerConversationMode={customerConversationMode}
                selectedCustomerEmployeeId={selectedCustomerEmployeeId}
                customerEmployeeChats={customerEmployeeChats}
                onSelectCustomerConversation={handleSelectCustomerConversation}
                onBackToList={() => {
                  setSelectedChatId(null);

                  setCustomerConversationMode("owner");

                  setSelectedCustomerEmployeeId(null);

                  setChatMessages([]);

                  setTypedMessage("");

                  setAttachment(null);

                  setReplyTo(null);

                  setEditingMessage(null);

                  setUnreadDividerMessageId(null);
                }}
                messagesEndRef={messagesEndRef}
                onSendMessage={handleSendMessage}
                onSendLeadReply={handleSendLeadReply}
                onDeleteConversation={handleDeleteConversation}
                onDeleteLead={handleDeleteLead}
                onUpdateLeadStatus={(status) => {
                  if (!selectedChat) {
                    return;
                  }

                  const updated = updateContactStatus(selectedChat.id, status);

                  setContactMessages(updated);
                }}
                unreadDividerMessageId={unreadDividerMessageId}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* =========================================================
 * GUEST DEMO GUARD
 * ========================================================= */

function Chat() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  if (isGuestAdmin) {
    return (
      <div
        className="flex items-center justify-center min-h-[60vh] p-6"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-3xl">
            💬
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            {lang === "ar"
              ? "المحادثات غير متاحة في النسخة التجريبية"
              : "Chat Is Unavailable in the Guest Demo"}
          </h2>

          <p className="text-sm leading-7 text-slate-500 dark:text-slate-400">
            {lang === "ar"
              ? "يمكنك استكشاف باقي مميزات لوحة التحكم باستخدام الحساب التجريبي. لاستخدام نظام المحادثات، يُرجى تجربة التطبيق بحساب فعلي."
              : "You can explore the other dashboard features using the guest demo. To try the chat system, please use a regular account."}
          </p>
        </div>
      </div>
    );
  }

  return <ChatContent />;
}

export default Chat;
