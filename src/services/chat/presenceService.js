const STORAGE_KEY = "saas_chat_presence";
const EVENT_NAME = "chat-presence-update";

const ONLINE_TIMEOUT = 15000;

const readPresenceMap = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw);

    return parsed &&
      typeof parsed === "object"
      ? parsed
      : {};
  } catch (error) {
    console.error(
      "Failed to read chat presence:",
      error
    );

    return {};
  }
};

const savePresenceMap = (presenceMap) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(presenceMap)
    );

    window.dispatchEvent(
      new CustomEvent(EVENT_NAME)
    );

    return true;
  } catch (error) {
    console.error(
      "Failed to save chat presence:",
      error
    );

    return false;
  }
};

const getPresenceEntry = (userId) => {
  if (!userId) {
    return null;
  }

  const presenceMap = readPresenceMap();

  return (
    presenceMap[String(userId)] ||
    null
  );
};

export const setUserOnline = (
  userId
) => {
  if (!userId) {
    return false;
  }

  const normalizedId = String(userId);

  const presenceMap =
    readPresenceMap();

  const current =
    presenceMap[normalizedId] || {};

  presenceMap[normalizedId] = {
    online: true,
    updatedAt: Date.now(),
    lastSeen:
      current.lastSeen ||
      null,
  };

  return savePresenceMap(
    presenceMap
  );
};

export const setUserOffline = (
  userId
) => {
  if (!userId) {
    return false;
  }

  const normalizedId = String(userId);

  const presenceMap =
    readPresenceMap();

  const current =
    presenceMap[normalizedId];

  if (!current) {
    return false;
  }

  presenceMap[normalizedId] = {
    ...current,
    online: false,
    updatedAt: Date.now(),
    lastSeen: Date.now(),
  };

  return savePresenceMap(
    presenceMap
  );
};

export const getUserPresence = (
  userId
) => {
  if (!userId) {
    return {
      online: false,
      lastSeen: null,
    };
  }

  const entry =
    getPresenceEntry(userId);

  if (!entry) {
    return {
      online: false,
      lastSeen: null,
    };
  }

  const updatedAt =
    Number(entry.updatedAt) || 0;

  const lastSeen =
    Number(entry.lastSeen) ||
    updatedAt ||
    null;

  const isFresh =
    Date.now() - updatedAt <=
    ONLINE_TIMEOUT;

  return {
    online:
      entry.online === true &&
      isFresh,
    lastSeen,
  };
};

export const getPresenceSnapshot = (
  userId
) => {
  const presence =
    getUserPresence(userId);

  return [
    presence.online ? "1" : "0",
    presence.lastSeen || "",
  ].join(":");
};

export const CHAT_PRESENCE_EVENT =
  EVENT_NAME;

export const CHAT_PRESENCE_STORAGE_KEY =
  STORAGE_KEY;

export const CHAT_PRESENCE_TIMEOUT =
  ONLINE_TIMEOUT;