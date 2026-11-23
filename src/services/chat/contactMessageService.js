const STORAGE_KEY = "contactMessages";

const normalizeEmail = (email) => {
  return (email || "").trim().toLowerCase();
};

/**
 * Makes sure old leads created before conversation history
 * are converted into the new messages structure.
 */
const normalizeContactMessage = (lead) => {
  if (!lead) return lead;

  let messages = Array.isArray(lead.messages)
    ? lead.messages
    : [];

  // Migrate old leads that only had `message`
  if (messages.length === 0 && lead.message?.trim()) {
    messages = [
      {
        id: `${lead.id}-initial`,
        text: lead.message,
        sender: "lead",
        createdAt: lead.createdAt || new Date().toISOString(),
      },
    ];
  }

  return {
    ...lead,
    messages,
  };
};

/**
 * Read all contact messages from LocalStorage.
 */
export const getContactMessages = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeContactMessage);
  } catch {
    return [];
  }
};

/**
 * Save all contact messages and notify the application.
 */
export const saveContactMessages = (messages) => {
  const normalizedMessages = messages.map(
    normalizeContactMessage,
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalizedMessages),
  );

  window.dispatchEvent(new Event("contact-update"));

  return normalizedMessages;
};

/**
 * Create a new lead or append a new message
 * to an existing lead identified by email.
 */
export const saveContactMessage = ({
  name,
  email,
  message,
}) => {
  const cleanName = (name || "").trim();
  const cleanEmail = (email || "").trim();
  const cleanMessage = (message || "").trim();

  if (!cleanEmail || !cleanMessage) {
    return getContactMessages();
  }

  const normalizedEmail = normalizeEmail(cleanEmail);
  const now = new Date().toISOString();

  const existingMessages = getContactMessages();

  const existingIndex = existingMessages.findIndex(
    (item) =>
      normalizeEmail(item.email) === normalizedEmail,
  );

  /*
   * Existing Lead
   */
  if (existingIndex !== -1) {
    const existingLead = normalizeContactMessage(
      existingMessages[existingIndex],
    );

    const newMessage = {
      id: `lead-${Date.now()}`,
      text: cleanMessage,
      sender: "lead",
      createdAt: now,
    };

    const updatedLead = {
      ...existingLead,

      name: cleanName || existingLead.name,
      email: existingLead.email || cleanEmail,

      // Backward compatibility
      message: cleanMessage,

      // Full conversation
      messages: [
        ...(existingLead.messages || []),
        newMessage,
      ],

      updatedAt: now,

      // New incoming customer message
      unread: (Number(existingLead.unread) || 0) + 1,

      // Never reset existing status
      status: existingLead.status || "New Lead",
    };

    const updatedMessages = [...existingMessages];

    updatedMessages[existingIndex] = updatedLead;

    return saveContactMessages(updatedMessages);
  }

  /*
   * New Lead
   */
  const newLeadId = `lead-${Date.now()}`;

  const newMessage = {
    id: `${newLeadId}-message`,
    text: cleanMessage,
    sender: "lead",
    createdAt: now,
  };

  const newLead = {
    id: newLeadId,

    name: cleanName,
    email: cleanEmail,

    // Latest message
    message: cleanMessage,

    // Full conversation
    messages: [newMessage],

    createdAt: now,
    updatedAt: now,

    unread: 1,

    status: "New Lead",
  };

  return saveContactMessages([
    ...existingMessages,
    newLead,
  ]);
};

/**
 * Find a single lead by ID.
 */
export const getContactMessageById = (leadId) => {
  const messages = getContactMessages();

  return (
    messages.find(
      (lead) => String(lead.id) === String(leadId),
    ) || null
  );
};

/**
 * Update an existing lead.
 */
export const updateContactMessage = (
  leadId,
  updates,
) => {
  const messages = getContactMessages();

  const updatedMessages = messages.map((lead) => {
    if (String(lead.id) !== String(leadId)) {
      return lead;
    }

    return {
      ...lead,
      ...updates,
      updatedAt:
        updates.updatedAt ||
        new Date().toISOString(),
    };
  });

  return saveContactMessages(updatedMessages);
};

/**
 * Update only the lead status.
 */
export const updateContactStatus = (
  leadId,
  status,
) => {
  return updateContactMessage(leadId, {
    status,
  });
};

/**
 * Add a message to an existing lead conversation.
 */
export const addMessageToContact = (
  leadId,
  {
    text,
    sender = "admin",
  },
) => {
  const cleanText = (text || "").trim();

  if (!cleanText) {
    return getContactMessages();
  }

  const messages = getContactMessages();
  const now = new Date().toISOString();

  const updatedMessages = messages.map((lead) => {
    if (String(lead.id) !== String(leadId)) {
      return lead;
    }

    const newMessage = {
      id: `${sender}-${Date.now()}`,
      text: cleanText,
      sender,
      createdAt: now,
    };

    return {
      ...lead,

      messages: [
        ...(lead.messages || []),
        newMessage,
      ],

      // Keep latest message for compatibility
      message: cleanText,

      lastMessage: cleanText,
      lastMessageAt: now,

      updatedAt: now,

      // Admin has now handled the lead
      ...(sender === "admin" && {
        unread: 0,
      }),
    };
  });

  return saveContactMessages(updatedMessages);
};

/**
 * Delete a lead completely.
 */
export const deleteContactMessage = (leadId) => {
  const messages = getContactMessages();

  const updatedMessages = messages.filter(
    (lead) =>
      String(lead.id) !== String(leadId),
  );

  return saveContactMessages(updatedMessages);
};