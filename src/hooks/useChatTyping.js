import {
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";

import {
  CHAT_TYPING_EVENT,
  setTypingStatus,
} from "../services/chat/typingService";

const STORAGE_KEY = "saas_chat_typing";
const TYPING_TIMEOUT = 4000;
const REFRESH_INTERVAL = 1000;

const getTypingKey = (userId, peerId) => {
  const ids = [
    String(userId),
    String(peerId),
  ].sort();

  return `${ids[0]}:${ids[1]}`;
};

const readPeerTyping = (userId, peerId) => {
  if (!userId || !peerId) {
    return false;
  }

  try {
    const raw = localStorage.getItem(
      STORAGE_KEY
    );

    if (!raw) {
      return false;
    }

    const typingMap = JSON.parse(raw);

    if (
      !typingMap ||
      typeof typingMap !== "object"
    ) {
      return false;
    }

    const key = getTypingKey(
      userId,
      peerId
    );

    const entry = typingMap[key];

    if (
      !entry ||
      typeof entry !== "object"
    ) {
      return false;
    }

    const peerTimestamp =
      entry[String(peerId)];

    if (!peerTimestamp) {
      return false;
    }

    const elapsed =
      Date.now() -
      Number(peerTimestamp);

    return (
      elapsed >= 0 &&
      elapsed <= TYPING_TIMEOUT
    );
  } catch (error) {
    console.error(
      "Failed to read peer typing state:",
      error
    );

    return false;
  }
};

function useChatTyping(userId, peerId) {
  const getSnapshot = useCallback(() => {
    return readPeerTyping(
      userId,
      peerId
    );
  }, [userId, peerId]);

  const getServerSnapshot =
    useCallback(() => {
      return false;
    }, []);

  const subscribe = useCallback(
    (onStoreChange) => {
      if (!userId || !peerId) {
        return () => {};
      }

      const handleTypingUpdate = () => {
        onStoreChange();
      };

      const handleStorage = (event) => {
        if (
          event.key === STORAGE_KEY
        ) {
          onStoreChange();
        }
      };

      window.addEventListener(
        CHAT_TYPING_EVENT,
        handleTypingUpdate
      );

      window.addEventListener(
        "storage",
        handleStorage
      );

      const intervalId =
        window.setInterval(
          onStoreChange,
          REFRESH_INTERVAL
        );

      return () => {
        window.removeEventListener(
          CHAT_TYPING_EVENT,
          handleTypingUpdate
        );

        window.removeEventListener(
          "storage",
          handleStorage
        );

        window.clearInterval(
          intervalId
        );
      };
    },
    [userId, peerId]
  );

  const peerTyping =
    useSyncExternalStore(
      subscribe,
      getSnapshot,
      getServerSnapshot
    );

  useEffect(() => {
    return () => {
      if (userId && peerId) {
        setTypingStatus(
          userId,
          peerId,
          false
        );
      }
    };
  }, [userId, peerId]);

  return peerTyping;
}

export default useChatTyping;