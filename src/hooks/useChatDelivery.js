import { useEffect } from "react";

import {
  getUserConversations,
  markConversationAsDelivered,
} from "../services/chat/chatService";

const STORAGE_KEY =
  "saas_conversations";

const markAllAsDelivered = (
  userId,
) => {
  if (!userId) {
    return;
  }

  const conversations =
    getUserConversations(userId);

  conversations.forEach(
    (conversation) => {
      markConversationAsDelivered(
        conversation.id,
        userId,
      );
    },
  );
};

function useChatDelivery(userId) {
  useEffect(() => {
    if (!userId) {
      return undefined;
    }

    /*
     * Existing messages become delivered
     * when the user's chat app is active.
     */
    markAllAsDelivered(userId);

    const handleChatUpdate = (
      event,
    ) => {
      const conversationId =
        event.detail?.conversationId;

      if (!conversationId) {
        return;
      }

      markConversationAsDelivered(
        conversationId,
        userId,
      );
    };

    const handleStorage = (
      event,
    ) => {
      if (
        event.key !== STORAGE_KEY
      ) {
        return;
      }

      /*
       * Storage events from another tab
       * do not carry conversation details,
       * so refresh delivery states for
       * this user's conversations.
       */
      markAllAsDelivered(userId);
    };

    window.addEventListener(
      "chat-update",
      handleChatUpdate,
    );

    window.addEventListener(
      "storage",
      handleStorage,
    );

    return () => {
      window.removeEventListener(
        "chat-update",
        handleChatUpdate,
      );

      window.removeEventListener(
        "storage",
        handleStorage,
      );
    };
  }, [userId]);
}

export default useChatDelivery;