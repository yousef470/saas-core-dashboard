import { notifyCustomerSupportMessage } from "../notificationService";

const STORAGE_KEY = "saas_conversations";
const USERS_STORAGE_KEY = "saas_users";
const CRM_STORAGE_KEY = "crm_customers";

/**
 * Safely read JSON from localStorage.
 */
const readStorage = (key, fallback = []) => {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) {
      return fallback;
    }

    const parsed = JSON.parse(saved);

    return parsed ?? fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
};

/**
 * Save JSON to localStorage.
 */
const writeStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    return false;
  }
};

/**
 * Generate a unique ID.
 */
const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

/**
 * Get all registered users.
 *
 * Chat users come directly from saas_users,
 * which is already managed by AuthProvider.
 */
export const getChatUsers = () => {
  const users = readStorage(USERS_STORAGE_KEY, []);

  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    accountType: user.accountType,
    status: user.status,
    avatar: user.avatar || "",
    language: user.language || "en",
  }));
};

/**
 * Notify a customer when an admin/employee
 * sends a new support message.
 *
 * Customer -> Admin/Employee:
 * No customer notification.
 *
 * Admin/Employee -> Customer:
 * Customer notification.
 */
const notifyCustomerSupportIfNeeded = ({
  senderId,
  receiverId,
  conversationId,
}) => {
  try {
    const users = getChatUsers();

    const sender = users.find((user) => String(user.id) === String(senderId));

    const receiver = users.find(
      (user) => String(user.id) === String(receiverId),
    );

    if (!sender || !receiver) {
      return;
    }

    const isCustomerSender =
      sender.accountType === "customer" || sender.role === "customer";

    const isCustomerReceiver =
      receiver.accountType === "customer" || receiver.role === "customer";

    /*
     * Only notify when an admin/employee
     * sends a message to a customer.
     */
    if (!isCustomerReceiver || isCustomerSender) {
      return;
    }

    notifyCustomerSupportMessage({
      userId: receiver.id,

      email: receiver.email,

      senderName: sender.name,

      conversationId,
    });
  } catch (error) {
    /*
     * Notification failure must never
     * prevent the chat message itself
     * from being sent successfully.
     */
    console.error("Failed to create customer support notification:", error);
  }
};

/**
 * Get CRM customers as chat users.
 */
export const getCRMChatUsers = () => {
  const customers = readStorage(CRM_STORAGE_KEY, []);

  return customers.map((customer) => ({
    id: String(customer.accountUserId || customer.id),

    crmCustomerId: String(customer.id),

    accountUserId: customer.accountUserId || "",

    name: customer.name || customer.fullName || "",

    email: customer.email || "",

    phone: customer.phone || "",

    company: customer.company || "",

    plan: customer.plan || "",

    planId: customer.planId || customer.plan || "",

    /*
     * Customer assignment
     */
    primaryEmployeeId: customer.primaryEmployeeId || null,

    assignedEmployeeIds: Array.isArray(customer.assignedEmployeeIds)
      ? customer.assignedEmployeeIds
      : [],

    supportRoleId: customer.supportRoleId || "",

    role: "customer",

    accountType: "customer",

    status: customer.status || "active",

    avatar: customer.avatar || "",

    type: "customer",
  }));
};

/**
 * Get all conversations.
 */
export const getConversations = () => {
  return readStorage(STORAGE_KEY, []);
};

/**
 * Save all conversations.
 */
const saveConversations = (conversations) => {
  return writeStorage(STORAGE_KEY, conversations);
};

/**
 * Create a stable conversation ID for two users.
 *
 * The order of the users does not matter.
 */
const buildConversationId = (userId1, userId2) => {
  return [String(userId1), String(userId2)].sort().join("__");
};

/**
 * Get a conversation between two users.
 */
export const getConversation = (userId1, userId2) => {
  if (!userId1 || !userId2 || userId1 === userId2) {
    return null;
  }

  const conversations = getConversations();

  const conversationId = buildConversationId(userId1, userId2);

  return (
    conversations.find((conversation) => conversation.id === conversationId) ||
    null
  );
};

/**
 * Create a new conversation between two users.
 */
export const createConversation = (userId1, userId2) => {
  if (!userId1 || !userId2 || userId1 === userId2) {
    return null;
  }

  const conversations = getConversations();

  const conversationId = buildConversationId(userId1, userId2);

  const existingConversation = conversations.find(
    (conversation) => conversation.id === conversationId,
  );

  if (existingConversation) {
    return existingConversation;
  }

  const now = new Date().toISOString();

  const newConversation = {
    id: conversationId,

    participants: [String(userId1), String(userId2)].sort(),

    messages: [],

    createdAt: now,

    updatedAt: now,
  };

  const updatedConversations = [...conversations, newConversation];

  saveConversations(updatedConversations);

  return newConversation;
};

/**
 * Get or create a conversation.
 */
export const getOrCreateConversation = (userId1, userId2) => {
  return (
    getConversation(userId1, userId2) || createConversation(userId1, userId2)
  );
};

/**
 * Normalize reply information.
 *
 * Important:
 * We intentionally keep reply data small.
 * We do NOT duplicate image/file Data URLs
 * inside every reply.
 */
const normalizeReplyTo = (replyTo) => {
  if (!replyTo?.id) {
    return null;
  }

  const normalized = {
    id: String(replyTo.id),

    senderId: replyTo.senderId !== undefined ? String(replyTo.senderId) : null,

    text: String(replyTo.text || ""),

    type: replyTo.type || "text",
  };

  /*
   * Keep the old single attachment
   * reference for reply previews.
   *
   * For grouped images, this can point
   * to the first image.
   */
  if (replyTo.attachment) {
    normalized.attachment = {
      name: replyTo.attachment.name || "",

      size: Number(replyTo.attachment.size) || 0,

      mimeType: replyTo.attachment.mimeType || "",
    };
  }

  if (replyTo.location) {
    normalized.location = {
      latitude: Number(replyTo.location.latitude),

      longitude: Number(replyTo.location.longitude),

      name: replyTo.location.name || "",
    };
  }

  return normalized;
};

/**
 * Normalize message reactions.
 *
 * Each reaction stores:
 * - emoji
 * - userIds who used this emoji
 */
const normalizeReactions = (reactions) => {
  if (!Array.isArray(reactions)) {
    return [];
  }

  return reactions
    .map((reaction) => {
      const emoji = String(reaction?.emoji || "").trim();

      const userIds = Array.isArray(reaction?.userIds)
        ? [
            ...new Set(
              reaction.userIds
                .filter((id) => id !== null && id !== undefined)
                .map((id) => String(id)),
            ),
          ]
        : [];

      if (!emoji || userIds.length === 0) {
        return null;
      }

      return {
        emoji,
        userIds,
      };
    })
    .filter(Boolean);
};

/**
 * Normalize image attachments.
 *
 * Each image keeps the same structure
 * already used by the existing system.
 */
const normalizeImageAttachments = (attachments) => {
  if (!Array.isArray(attachments)) {
    return [];
  }

  return attachments
    .filter((attachment) => attachment?.url && attachment?.name)
    .map((attachment) => ({
      name: attachment.name || "",

      url: attachment.url || "",

      size: Number(attachment.size) || 0,

      mimeType: attachment.mimeType || "application/octet-stream",
    }));
};

/**
 * Normalize optional message data.
 *
 * Supported message types:
 * - text
 * - image
 * - file
 * - location
 *
 * New:
 * - image messages can contain
 *   multiple attachments.
 */
const normalizeMessageData = (messageData = {}) => {
  const allowedTypes = ["text", "image", "file", "location"];

  const type = allowedTypes.includes(messageData?.type)
    ? messageData.type
    : "text";

  /*
   * Legacy single attachment.
   */
  const attachment = messageData?.attachment || null;

  /*
   * New grouped image attachments.
   */
  const attachments = normalizeImageAttachments(messageData?.attachments);

  const location = messageData?.location || null;

  const replyTo = normalizeReplyTo(messageData?.replyTo);

  return {
    type,

    attachment,

    attachments,

    location,

    replyTo,
  };
};

/**
 * Validate whether a message contains
 * usable content.
 */
const hasMessageContent = (cleanText, messageData) => {
  const { type, attachment, attachments, location } =
    normalizeMessageData(messageData);

  if (type === "text") {
    return Boolean(cleanText);
  }

  if (type === "image") {
    /*
     * New grouped image message.
     */
    if (Array.isArray(attachments) && attachments.length > 0) {
      return true;
    }

    /*
     * Backward compatibility:
     * old single image attachment.
     */
    return Boolean(attachment?.url && attachment?.name);
  }

  if (type === "file") {
    return Boolean(attachment?.url && attachment?.name);
  }

  if (type === "location") {
    return Boolean(
      location &&
      typeof location.latitude === "number" &&
      typeof location.longitude === "number",
    );
  }

  return false;
};

/**
 * Build a message object.
 */
const buildMessage = ({
  senderId,
  receiverId = null,
  text = "",
  messageData = {},
}) => {
  const cleanText = String(text || "").trim();

  const { type, attachment, attachments, location, replyTo } =
    normalizeMessageData(messageData);

  const message = {
    id: generateId(),

    senderId: String(senderId),

    receiverId:
      receiverId !== null && receiverId !== undefined
        ? String(receiverId)
        : null,

    type,

    text: cleanText,

    createdAt: new Date().toISOString(),

    read: false,

    delivery: "sent",

    deliveredAt: null,

    readAt: null,
  };

  /*
   * IMAGE MESSAGE
   *
   * Supports both:
   * - new grouped attachments
   * - old single attachment
   */
  if (type === "image") {
    const imageAttachments =
      attachments.length > 0
        ? attachments
        : attachment?.url && attachment?.name
          ? [
              {
                name: attachment.name || "",

                url: attachment.url || "",

                size: Number(attachment.size) || 0,

                mimeType: attachment.mimeType || "application/octet-stream",
              },
            ]
          : [];

    if (imageAttachments.length > 0) {
      /*
       * New grouped image structure.
       */
      message.attachments = imageAttachments;

      /*
       * Keep the first image in the
       * legacy field as well.
       *
       * This prevents existing reply
       * and old attachment logic from
       * breaking.
       */
      message.attachment = imageAttachments[0];
    }
  }

  /*
   * FILE MESSAGE
   */
  if (type === "file" && attachment) {
    message.attachment = {
      name: attachment.name || "",

      url: attachment.url || "",

      size: Number(attachment.size) || 0,

      mimeType: attachment.mimeType || "application/octet-stream",
    };
  }

  /*
   * LOCATION MESSAGE
   */
  if (type === "location" && location) {
    message.location = {
      latitude: Number(location.latitude),

      longitude: Number(location.longitude),

      name: location.name || "",
    };
  }

  if (replyTo) {
    message.replyTo = replyTo;
  }

  return message;
};

/**
 * Toggle a reaction on a message.
 *
 * If the current user already reacted
 * with the emoji, remove that reaction.
 *
 * Otherwise, add the user to that emoji.
 */
export const toggleMessageReaction = (
  conversationId,
  messageId,
  userId,
  emoji,
) => {
  if (!conversationId || !messageId || !userId || !emoji) {
    return {
      success: false,
      message: "Invalid reaction data",
    };
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return {
      success: false,
      message: "Conversation not found",
    };
  }

  const normalizedUserId = String(userId);

  const normalizedEmoji = String(emoji).trim();

  if (!normalizedEmoji) {
    return {
      success: false,
      message: "Invalid reaction emoji",
    };
  }

  let updatedMessage = null;

  const updatedMessages = (conversation.messages || []).map((message) => {
    if (String(message.id) !== String(messageId)) {
      return message;
    }

    const reactions = normalizeReactions(message.reactions);

    /*
     * Find the reaction currently used
     * by this user on this message.
     */
    const currentUserReaction = reactions.find((reaction) =>
      reaction.userIds.includes(normalizedUserId),
    );

    /*
     * If the user clicks the SAME emoji:
     * remove their reaction completely.
     */
    if (currentUserReaction?.emoji === normalizedEmoji) {
      const updatedReactions = reactions
        .map((reaction) => ({
          ...reaction,

          userIds: reaction.userIds.filter((id) => id !== normalizedUserId),
        }))
        .filter((reaction) => reaction.userIds.length > 0);

      updatedMessage = {
        ...message,

        reactions: updatedReactions,
      };

      return updatedMessage;
    }

    /*
     * If the user already has a DIFFERENT
     * reaction, remove it first.
     */
    let updatedReactions = reactions
      .map((reaction) => ({
        ...reaction,

        userIds: reaction.userIds.filter((id) => id !== normalizedUserId),
      }))
      .filter((reaction) => reaction.userIds.length > 0);

    /*
     * Add the new reaction.
     */
    const existingNewReactionIndex = updatedReactions.findIndex(
      (reaction) => reaction.emoji === normalizedEmoji,
    );

    if (existingNewReactionIndex === -1) {
      updatedReactions.push({
        emoji: normalizedEmoji,

        userIds: [normalizedUserId],
      });
    } else {
      updatedReactions[existingNewReactionIndex] = {
        ...updatedReactions[existingNewReactionIndex],

        userIds: [
          ...updatedReactions[existingNewReactionIndex].userIds,

          normalizedUserId,
        ],
      };
    }

    updatedMessage = {
      ...message,

      reactions: updatedReactions,
    };

    return updatedMessage;
  });

  if (!updatedMessage) {
    return {
      success: false,
      message: "Message not found",
    };
  }

  const updatedConversation = {
    ...conversation,

    messages: updatedMessages,

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  const saved = saveConversations(updatedConversations);

  if (!saved) {
    return {
      success: false,
      message: "Failed to save reaction",
    };
  }

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "reaction",

        message: updatedMessage,

        userId: normalizedUserId,

        emoji: normalizedEmoji,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    message: updatedMessage,
  };
};

/**
 * Toggle a pinned state on a message.
 *
 * Any participant in the conversation can
 * pin or unpin a message.
 */
export const toggleMessagePin = (conversationId, messageId, userId) => {
  if (!conversationId || !messageId || !userId) {
    return {
      success: false,
      message: "Invalid pin data",
    };
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return {
      success: false,
      message: "Conversation not found",
    };
  }

  const normalizedUserId = String(userId);

  const isParticipant = conversation.participants?.some(
    (id) => String(id) === normalizedUserId,
  );

  if (!isParticipant) {
    return {
      success: false,
      message: "You are not a participant in this conversation",
    };
  }

  let updatedMessage = null;

  const updatedMessages = (conversation.messages || []).map((message) => {
    if (String(message.id) !== String(messageId)) {
      return message;
    }

    const isPinned = message.pinned === true;

    updatedMessage = {
      ...message,

      pinned: !isPinned,

      pinnedAt: !isPinned ? new Date().toISOString() : null,

      pinnedBy: !isPinned ? normalizedUserId : null,
    };

    return updatedMessage;
  });

  if (!updatedMessage) {
    return {
      success: false,
      message: "Message not found",
    };
  }

  const updatedConversation = {
    ...conversation,

    messages: updatedMessages,

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  const saved = saveConversations(updatedConversations);

  if (!saved) {
    return {
      success: false,
      message: "Failed to save pin state",
    };
  }

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "pin",

        message: updatedMessage,

        messageId: String(messageId),

        userId: normalizedUserId,

        pinned: updatedMessage.pinned,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    message: updatedMessage,
  };
};

/**
 * Edit a text message.
 *
 * Only the original sender can edit
 * their own message.
 */
export const editMessage = (conversationId, messageId, userId, newText) => {
  if (!conversationId || !messageId || !userId) {
    return {
      success: false,
      message: "Invalid message data",
    };
  }

  const cleanText = String(newText || "").trim();

  if (!cleanText) {
    return {
      success: false,
      message: "Message cannot be empty",
    };
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return {
      success: false,
      message: "Conversation not found",
    };
  }

  const normalizedUserId = String(userId);

  let updatedMessage = null;

  const updatedMessages = (conversation.messages || []).map((message) => {
    if (String(message.id) !== String(messageId)) {
      return message;
    }

    if (String(message.senderId) !== normalizedUserId) {
      return message;
    }

    if (message.type !== "text") {
      return message;
    }

    updatedMessage = {
      ...message,

      text: cleanText,

      edited: true,

      editedAt: new Date().toISOString(),
    };

    return updatedMessage;
  });

  if (!updatedMessage) {
    const messageExists = (conversation.messages || []).some(
      (message) => String(message.id) === String(messageId),
    );

    return {
      success: false,

      message: messageExists
        ? "You cannot edit this message"
        : "Message not found",
    };
  }

  const updatedConversation = {
    ...conversation,

    messages: updatedMessages,

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  const saved = saveConversations(updatedConversations);

  if (!saved) {
    return {
      success: false,
      message: "Failed to save edited message",
    };
  }

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "edit",

        message: updatedMessage,

        userId: normalizedUserId,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    message: updatedMessage,
  };
};

/**
 * Delete a message.
 *
 * Only the original sender can delete
 * their own message.
 */
export const deleteMessage = (conversationId, messageId, userId) => {
  if (!conversationId || !messageId || !userId) {
    return {
      success: false,
      message: "Invalid message data",
    };
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return {
      success: false,
      message: "Conversation not found",
    };
  }

  const normalizedUserId = String(userId);

  const targetMessage = (conversation.messages || []).find(
    (message) => String(message.id) === String(messageId),
  );

  if (!targetMessage) {
    return {
      success: false,
      message: "Message not found",
    };
  }

  if (String(targetMessage.senderId) !== normalizedUserId) {
    return {
      success: false,

      message: "You cannot delete this message",
    };
  }

  const updatedMessages = (conversation.messages || []).filter(
    (message) => String(message.id) !== String(messageId),
  );

  const updatedConversation = {
    ...conversation,

    messages: updatedMessages,

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  const saved = saveConversations(updatedConversations);

  if (!saved) {
    return {
      success: false,
      message: "Failed to delete message",
    };
  }

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "message-delete",

        messageId: String(messageId),

        userId: normalizedUserId,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    messageId: String(messageId),
  };
};

/**
 * Send a message between two users.
 */
export const sendMessage = (senderId, receiverId, text, messageData = {}) => {
  if (!senderId || !receiverId || senderId === receiverId) {
    return {
      success: false,
      message: "Invalid conversation participants",
    };
  }

  const cleanText = String(text || "").trim();

  if (!hasMessageContent(cleanText, messageData)) {
    return {
      success: false,
      message: "Message cannot be empty",
    };
  }

  const conversations = getConversations();

  const conversationId = buildConversationId(senderId, receiverId);

  let conversation = conversations.find((item) => item.id === conversationId);

  const now = new Date().toISOString();

  const newMessage = buildMessage({
    senderId,

    receiverId,

    text: cleanText,

    messageData,
  });

  if (!conversation) {
    conversation = {
      id: conversationId,

      participants: [String(senderId), String(receiverId)].sort(),

      messages: [],

      createdAt: now,

      updatedAt: now,
    };
  }

  const updatedConversation = {
    ...conversation,

    messages: [...(conversation.messages || []), newMessage],

    updatedAt: now,
  };

  const updatedConversations = conversations.some(
    (item) => item.id === conversationId,
  )
    ? conversations.map((item) =>
        item.id === conversationId ? updatedConversation : item,
      )
    : [...conversations, updatedConversation];

  saveConversations(updatedConversations);

  /*
   * Notify the customer only when
   * an admin/employee sends a support message
   * to the customer.
   */
  notifyCustomerSupportIfNeeded({
    senderId,
    receiverId,
    conversationId,
  });

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        senderId: String(senderId),

        receiverId: String(receiverId),

        message: newMessage,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    message: newMessage,
  };
};

/**
 * Send a message into an existing conversation.
 */
export const sendMessageToConversation = (
  conversationId,
  senderId,
  text,
  messageData = {},
) => {
  if (!conversationId || !senderId) {
    return {
      success: false,
      message: "Invalid conversation",
    };
  }

  const cleanText = String(text || "").trim();

  if (!hasMessageContent(cleanText, messageData)) {
    return {
      success: false,
      message: "Message cannot be empty",
    };
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return {
      success: false,
      message: "Conversation not found",
    };
  }

  /*
   * Find the other participant.
   *
   * This is required so every message knows
   * who should receive it.
   */
  const receiverId =
    conversation.participants?.find((id) => String(id) !== String(senderId)) ||
    null;

  if (!receiverId) {
    return {
      success: false,
      message: "Conversation receiver not found",
    };
  }

  const newMessage = buildMessage({
    senderId,

    receiverId,

    text: cleanText,

    messageData,
  });

  const updatedConversation = {
    ...conversation,

    messages: [...(conversation.messages || []), newMessage],

    updatedAt: newMessage.createdAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  saveConversations(updatedConversations);

  /*
   * Notify the customer only when
   * an admin/employee sends a support message
   * to the customer.
   */
  notifyCustomerSupportIfNeeded({
    senderId,
    receiverId,
    conversationId,
  });

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        senderId: String(senderId),

        receiverId: String(receiverId),

        message: newMessage,
      },
    }),
  );

  return {
    success: true,

    conversation: updatedConversation,

    message: newMessage,
  };
};

/**
 * Mark messages sent to the current user
 * as delivered.
 *
 * Delivered means the receiver's app is active
 * and has received/synchronized the conversation.
 */
export const markConversationAsDelivered = (conversationId, userId) => {
  if (!conversationId || !userId) {
    return null;
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return null;
  }

  const now = new Date().toISOString();

  let changed = false;

  const updatedMessages = (conversation.messages || []).map((message) => {
    const isForCurrentUser = String(message.receiverId) === String(userId);

    if (!isForCurrentUser) {
      return message;
    }

    /*
     * Already read means the message is
     * automatically delivered as well.
     */
    if (message.read === true || message.delivery === "read") {
      return {
        ...message,

        delivery: "read",
      };
    }

    if (message.delivery === "delivered") {
      return message;
    }

    changed = true;

    return {
      ...message,

      delivery: "delivered",

      deliveredAt: message.deliveredAt || now,
    };
  });

  if (!changed) {
    return conversation;
  }

  const updatedConversation = {
    ...conversation,

    messages: updatedMessages,

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  saveConversations(updatedConversations);

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "delivered",

        userId: String(userId),
      },
    }),
  );

  return updatedConversation;
};

/**
 * Mark all messages sent to the current user
 * in a conversation as read.
 */
export const markConversationAsRead = (conversationId, userId) => {
  if (!conversationId || !userId) {
    return null;
  }

  const conversations = getConversations();

  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return null;
  }

  const now = new Date().toISOString();

  const updatedConversation = {
    ...conversation,

    messages: (conversation.messages || []).map((message) =>
      String(message.receiverId) === String(userId)
        ? {
            ...message,

            read: true,

            delivery: "read",

            deliveredAt: message.deliveredAt || now,

            readAt: message.readAt || now,
          }
        : message,
    ),

    updatedAt: conversation.updatedAt,
  };

  const updatedConversations = conversations.map((item) =>
    item.id === conversationId ? updatedConversation : item,
  );

  saveConversations(updatedConversations);

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "read",

        userId: String(userId),
      },
    }),
  );

  return updatedConversation;
};

/**
 * Get unread message count for a user.
 */
export const getUnreadCount = (userId) => {
  if (!userId) {
    return 0;
  }

  const conversations = getConversations();

  return conversations.reduce((total, conversation) => {
    const unreadMessages = (conversation.messages || []).filter(
      (message) =>
        message.receiverId === String(userId) && message.read === false,
    );

    return total + unreadMessages.length;
  }, 0);
};

/**
 * Get unread count for a specific conversation.
 */
export const getConversationUnreadCount = (conversationId, userId) => {
  if (!conversationId || !userId) {
    return 0;
  }

  const conversation = getConversations().find(
    (item) => item.id === conversationId,
  );

  if (!conversation) {
    return 0;
  }

  return (conversation.messages || []).filter(
    (message) =>
      message.receiverId === String(userId) && message.read === false,
  ).length;
};

/**
 * Delete a conversation.
 */
export const deleteConversation = (conversationId) => {
  if (!conversationId) {
    return false;
  }

  const conversations = getConversations();

  const updatedConversations = conversations.filter(
    (conversation) => conversation.id !== conversationId,
  );

  const changed = updatedConversations.length !== conversations.length;

  if (!changed) {
    return false;
  }

  saveConversations(updatedConversations);

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        conversationId,

        type: "delete",
      },
    }),
  );

  return true;
};

/**
 * Delete all conversations.
 */
export const clearAllConversations = () => {
  localStorage.removeItem(STORAGE_KEY);

  window.dispatchEvent(
    new CustomEvent("chat-update", {
      detail: {
        type: "clear",
      },
    }),
  );
};

/**
 * Get the last message.
 */
export const getLastMessage = (conversation) => {
  if (!conversation?.messages?.length) {
    return null;
  }

  return conversation.messages[conversation.messages.length - 1];
};

/**
 * Get conversations for a user.
 */
export const getUserConversations = (userId) => {
  if (!userId) {
    return [];
  }

  const conversations = getConversations();

  return conversations
    .filter((conversation) =>
      conversation.participants?.includes(String(userId)),
    )
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
};

/**
 * Get the other participant.
 */
export const getOtherParticipantId = (conversation, currentUserId) => {
  if (!conversation?.participants || !currentUserId) {
    return null;
  }

  return (
    conversation.participants.find((id) => id !== String(currentUserId)) || null
  );
};
