import {
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";

import {
  CHAT_PRESENCE_EVENT,
  CHAT_PRESENCE_STORAGE_KEY,
  getPresenceSnapshot,
  setUserOffline,
  setUserOnline,
} from "../services/chat/presenceService";

const HEARTBEAT_INTERVAL = 5000;
const REFRESH_INTERVAL = 1000;

const parseSnapshot = (
  snapshot
) => {
  const [onlineValue, lastSeenValue] =
    String(snapshot || "").split(":");

  return {
    online: onlineValue === "1",
    lastSeen: lastSeenValue
      ? Number(lastSeenValue)
      : null,
  };
};

function useChatPresence(
  userId,
  peerId
) {
  const getSnapshot = useCallback(() => {
    if (!peerId) {
      return "0:";
    }

    return getPresenceSnapshot(
      peerId
    );
  }, [peerId]);

  const getServerSnapshot =
    useCallback(() => {
      return "0:";
    }, []);

  const subscribe = useCallback(
    (onStoreChange) => {
      if (!peerId) {
        return () => {};
      }

      const handlePresenceUpdate =
        () => {
          onStoreChange();
        };

      const handleStorage = (
        event
      ) => {
        if (
          event.key ===
          CHAT_PRESENCE_STORAGE_KEY
        ) {
          onStoreChange();
        }
      };

      window.addEventListener(
        CHAT_PRESENCE_EVENT,
        handlePresenceUpdate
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
          CHAT_PRESENCE_EVENT,
          handlePresenceUpdate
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
    [peerId]
  );

  const snapshot =
    useSyncExternalStore(
      subscribe,
      getSnapshot,
      getServerSnapshot
    );

  useEffect(() => {
    if (!userId) {
      return undefined;
    }

    setUserOnline(userId);

    const heartbeatId =
      window.setInterval(() => {
        setUserOnline(userId);
      }, HEARTBEAT_INTERVAL);

    return () => {
      window.clearInterval(
        heartbeatId
      );

      setUserOffline(userId);
    };
  }, [userId]);

  return parseSnapshot(snapshot);
}

export default useChatPresence;