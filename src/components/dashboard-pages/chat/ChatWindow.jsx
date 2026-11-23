import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import ChatWindowHeader from "./ChatWindowHeader";
import LeadDetails from "./LeadDetails";
import LeadConversation from "./LeadConversation";
import CustomerConversation from "./CustomerConversation";
import MessageInput from "./MessageInput";
import EmptyChatState from "./EmptyChatState";
import TypingIndicator from "./TypingIndicator";

import useChatTyping from "../../../hooks/useChatTyping";
import { setTypingStatus } from "../../../services/chat/typingService";
import useChatPresence from "../../../hooks/useChatPresence";

function ChatWindow({
  selectedChat,
  activeCategory,
  chatMessages,
  user,
  lang,
  t,
  leadReply,
  setLeadReply,
  typedMessage,
  setTypedMessage,
  messagesEndRef,
  onSendMessage,
  onSendLeadReply,
  onDeleteConversation,
  onDeleteLead,
  onUpdateLeadStatus,
  attachment,
  onAttachmentChange,
  replyTo,
  onReplyToMessage,
  onCancelReply,
  onToggleReaction,
  onTogglePin,
  onEditMessage,
  onDeleteMessage,
  editingMessage,
  onSaveEdit,
  onCancelEdit,
  onBackToList,
  unreadDividerMessageId,
  canInteractWithCustomerChat,
  isPrivilegedCustomerViewer,
  customerConversationMode,
  selectedCustomerEmployeeId,
  customerEmployeeChats,
  onSelectCustomerConversation,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const [searchHighlightedMessageId, setSearchHighlightedMessageId] =
    useState(null);

  const peerPresence = useChatPresence(
    user?.id,
    activeCategory !== "leads" ? selectedChat?.id : null,
  );

  const isPeerTyping = useChatTyping(
    user?.id,
    activeCategory !== "leads" ? selectedChat?.id : null,
  );

  /*
   * Team chat:
   * - Owner/Admin can interact normally.
   *
   * Customer chat:
   * - Only assigned employees can interact.
   * - Owner/Admin are view-only.
   */
  const canInteractWithMessages =
    activeCategory === "team" || canInteractWithCustomerChat;

  const handleBackToList = () => {
    setSearchQuery("");

    setSearchHighlightedMessageId(null);

    onBackToList?.();
  };

  useEffect(() => {
    if (!user?.id || !selectedChat?.id) {
      return undefined;
    }

    return () => {
      setTypingStatus(user.id, selectedChat.id, false);
    };
  }, [user?.id, selectedChat?.id]);

  const handleTypingChange = (isTyping) => {
    if (!selectedChat?.id || !user?.id) {
      return;
    }

    if (activeCategory === "leads") {
      return;
    }

    setTypingStatus(user.id, selectedChat.id, isTyping);
  };

  return (
    <div className="h-full min-h-0 w-full overflow-hidden bg-white transition-colors dark:bg-slate-950">
      <AnimatePresence mode="wait">
        {selectedChat ? (
          <div
            key={selectedChat.id}
            className="flex h-full min-h-0 flex-col overflow-hidden"
          >
            {/* CONVERSATION HEADER */}
            <div className="shrink-0 border-b border-slate-200 dark:border-slate-800">
              <ChatWindowHeader
                selectedChat={selectedChat}
                activeCategory={activeCategory}
                t={t}
                lang={lang}
                presence={peerPresence}
                isPrivilegedCustomerViewer={isPrivilegedCustomerViewer}
                customerConversationMode={customerConversationMode}
                selectedCustomerEmployeeId={selectedCustomerEmployeeId}
                customerEmployeeChats={customerEmployeeChats}
                onSelectCustomerConversation={onSelectCustomerConversation}
                onDeleteConversation={
                  canInteractWithMessages ? onDeleteConversation : undefined
                }
                onBackToList={handleBackToList}
                chatMessages={chatMessages}
                onSearchQueryChange={setSearchQuery}
                onSearchResult={setSearchHighlightedMessageId}
              />
            </div>

            {/* MESSAGES AREA */}
            <div className="flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden custom-scrollbar px-4 sm:px-5 lg:px-6">
              {activeCategory === "leads" ? (
                <div className="mx-auto max-w-2xl space-y-5 py-5">
                  <LeadDetails
                    selectedChat={selectedChat}
                    t={t}
                    lang={lang}
                    onUpdateStatus={onUpdateLeadStatus}
                  />

                  <LeadConversation
                    selectedChat={selectedChat}
                    lang={lang}
                    t={t}
                    leadReply={leadReply}
                    setLeadReply={setLeadReply}
                    onSendLeadReply={onSendLeadReply}
                    onDeleteLead={onDeleteLead}
                  />
                </div>
              ) : (
                <div className="mx-auto max-w-5xl min-w-0 py-4">
                  <CustomerConversation
                    chatMessages={chatMessages}
                    user={user}
                    lang={lang}
                    t={t}
                    messagesEndRef={messagesEndRef}
                    onReply={
                      canInteractWithMessages ? onReplyToMessage : undefined
                    }
                    onToggleReaction={
                      canInteractWithMessages ? onToggleReaction : undefined
                    }
                    onTogglePin={
                      canInteractWithMessages ? onTogglePin : undefined
                    }
                    onEditMessage={
                      canInteractWithMessages ? onEditMessage : undefined
                    }
                    onDeleteMessage={
                      canInteractWithMessages ? onDeleteMessage : undefined
                    }
                    unreadDividerMessageId={unreadDividerMessageId}
                    canInteractWithMessages={canInteractWithMessages}
                    searchQuery={searchQuery}
                    searchHighlightedMessageId={searchHighlightedMessageId}
                  />
                </div>
              )}
            </div>

            {/* MESSAGE INPUT */}
            {activeCategory !== "leads" &&
              (activeCategory === "team" || canInteractWithCustomerChat) && (
                <div className="shrink-0 border-t border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-950 sm:px-5 lg:px-6">
                  <div className="mx-auto max-w-5xl">
                    <TypingIndicator visible={isPeerTyping} lang={lang} />

                    <MessageInput
                      typedMessage={typedMessage}
                      setTypedMessage={setTypedMessage}
                      onSendMessage={onSendMessage}
                      attachment={attachment}
                      onAttachmentChange={onAttachmentChange}
                      replyTo={replyTo}
                      onCancelReply={onCancelReply}
                      editingMessage={editingMessage}
                      onSaveEdit={onSaveEdit}
                      onCancelEdit={onCancelEdit}
                      onTypingChange={handleTypingChange}
                    />
                  </div>
                </div>
              )}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center p-6">
            <EmptyChatState t={t} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ChatWindow;
