const STORAGE_KEY = "saas_chat_typing";
const EVENT_NAME = "chat-typing-update";

const TYPING_TIMEOUT = 4000;

const getStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);

    return parsed && typeof parsed === "object"
      ? parsed
      : {};
  } catch (error) {
    console.error("Failed to read chat typing state:", error);
    return {};
  }
};

const saveStorage = (typingMap) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(typingMap)
    );

    window.dispatchEvent(
      new CustomEvent(EVENT_NAME)
    );

    return true;
  } catch (error) {
    console.error("Failed to save chat typing state:", error);
    return false;
  }
};

const getTypingKey = (userId, peerId) => {
  const ids = [
    String(userId),
    String(peerId),
  ].sort();

  return `${ids[0]}:${ids[1]}`;
};

export const setTypingStatus = (
  userId,
  peerId,
  isTyping
) => {
  if (!userId || !peerId) {
    return;
  }

  const normalizedUserId = String(userId);
  const key = getTypingKey(
    userId,
    peerId
  );

  const typingMap = getStorage();
  const currentEntry =
    typingMap[key] || {};

  if (isTyping) {
    currentEntry[normalizedUserId] =
      Date.now();

    typingMap[key] = currentEntry;
  } else {
    delete currentEntry[
      normalizedUserId
    ];

    if (
      Object.keys(currentEntry).length ===
      0
    ) {
      delete typingMap[key];
    } else {
      typingMap[key] = currentEntry;
    }
  }

  saveStorage(typingMap);
};

export const getTypingUsers = (
  userId,
  peerId
) => {
  if (!userId || !peerId) {
    return [];
  }

  const key = getTypingKey(
    userId,
    peerId
  );

  const typingMap = getStorage();

  const entry =
    typingMap[key] || {};

  const now = Date.now();

  const activeUsers = [];
  let hasExpiredEntries = false;

  Object.entries(entry).forEach(
    ([typingUserId, updatedAt]) => {
      if (
        now - Number(updatedAt) <=
        TYPING_TIMEOUT
      ) {
        activeUsers.push(
          String(typingUserId)
        );
        return;
      }

      delete entry[typingUserId];
      hasExpiredEntries = true;
    }
  );

  if (hasExpiredEntries) {
    if (
      Object.keys(entry).length ===
      0
    ) {
      delete typingMap[key];
    } else {
      typingMap[key] = entry;
    }

    saveStorage(typingMap);
  }

  return activeUsers;
};

export const isPeerTyping = (
  userId,
  peerId
) => {
  const typingUsers =
    getTypingUsers(
      userId,
      peerId
    );

  return typingUsers.includes(
    String(peerId)
  );
};

export const CHAT_TYPING_EVENT =
  EVENT_NAME;