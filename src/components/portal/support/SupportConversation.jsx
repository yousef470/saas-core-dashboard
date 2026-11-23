import { useEffect } from "react";

import CustomerConversation from "../../dashboard-pages/chat/CustomerConversation";
import MessageInput from "../../dashboard-pages/chat/MessageInput";
import TypingIndicator from "../../dashboard-pages/chat/TypingIndicator";

import useChatTyping from "../../../hooks/useChatTyping";
import useChatPresence from "../../../hooks/useChatPresence";

import { setTypingStatus } from "../../../services/chat/typingService";

import SupportConversationHeader from "./SupportConversationHeader";
import SupportSearchMenu from "./SupportSearchMenu";
import ChatPresenceStatus from "../../dashboard-pages/chat/ChatPresenceStatus";

function SupportConversation({
  selectedEmployee,
  chatMessages,
  user,
  lang,
  t,
  isArabic,
  messagesEndRef,
  typedMessage,
  setTypedMessage,
  attachment,
  setAttachment,
  replyTo,
  onReply,
  onCancelReply,
  editingMessage,
  onSaveEdit,
  onCancelEdit,
  onSendMessage,
  unreadDividerMessageId,
  onToggleReaction,
  onTogglePin,
  onEditMessage,
  onDeleteMessage,
  searchQuery,
  searchMatches,
  safeSearchResultIndex,
  searchInputRef,
  searchMenuRef,
  showChatSearch,
  onToggleChatSearch,
  onCloseChatSearch,
  onSearchChange,
  onNavigateSearchResult,
  onJumpToSearchResult,
  searchHighlightedMessageId,
  onBackToTeam,
}) {
  const searchResultCount =
    searchMatches.length;

  const employeePresence =
    useChatPresence(
      user?.id,
      selectedEmployee?.id,
    );

  /*
   * ---------------------------------------------------------
   * TYPING INDICATOR
   * ---------------------------------------------------------
   */

  const isEmployeeTyping =
    useChatTyping(
      user?.id,
      selectedEmployee?.id,
    );

  const handleTypingChange = (
    isTyping,
  ) => {
    if (
      !user?.id ||
      !selectedEmployee?.id
    ) {
      return;
    }

    setTypingStatus(
      user.id,
      selectedEmployee.id,
      isTyping,
    );
  };

  /*
   * Clear typing state when leaving
   * or switching conversation.
   */
  useEffect(() => {
    if (
      !user?.id ||
      !selectedEmployee?.id
    ) {
      return undefined;
    }

    return () => {
      setTypingStatus(
        user.id,
        selectedEmployee.id,
        false,
      );
    };
  }, [
    user?.id,
    selectedEmployee?.id,
  ]);

  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        min-w-0
        flex-col
        overflow-hidden
      "
      style={{
        background:
          "var(--bg-main)",
        color:
          "var(--text-main)",
      }}
      dir={
        isArabic
          ? "rtl"
          : "ltr"
      }
    >
      {/* -----------------------------------------------------
       * HEADER
       * ----------------------------------------------------- */}

      <div
        className="
          relative
          z-20
          shrink-0
          border-b
          px-4
          py-3.5
          sm:px-6
          sm:py-4
          lg:px-8
        "
        style={{
          background:
            "var(--bg-card)",
          borderColor:
            "var(--border)",
          boxShadow:
            "0 4px 18px rgba(15, 23, 42, 0.035)",
        }}
      >
        <SupportConversationHeader
          selectedEmployee={
            selectedEmployee
          }
          isArabic={isArabic}
          showChatSearch={
            showChatSearch
          }
          onBackToTeam={
            onBackToTeam
          }
          onToggleChatSearch={
            onToggleChatSearch
          }
        />

        <div
          className="
            mt-2
            flex
            items-center
            gap-2
            px-1
          "
        >
          <ChatPresenceStatus
            presence={
              employeePresence
            }
            lang={lang}
          />
        </div>

        <SupportSearchMenu
          selectedEmployee={
            selectedEmployee
          }
          user={user}
          isArabic={isArabic}
          searchQuery={
            searchQuery
          }
          searchMatches={
            searchMatches
          }
          safeSearchResultIndex={
            safeSearchResultIndex
          }
          searchInputRef={
            searchInputRef
          }
          searchMenuRef={
            searchMenuRef
          }
          showChatSearch={
            showChatSearch
          }
          onClose={
            onCloseChatSearch
          }
          onSearchChange={
            onSearchChange
          }
          onNavigateSearchResult={
            onNavigateSearchResult
          }
          onJumpToSearchResult={
            onJumpToSearchResult
          }
          searchResultCount={
            searchResultCount
          }
        />
      </div>

      {/* -----------------------------------------------------
       * MESSAGE AREA
       * ----------------------------------------------------- */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overflow-x-hidden
          overscroll-contain
          custom-scrollbar
        "
        style={{
          background:
            "var(--bg-main)",
        }}
      >
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
            px-4
            py-5
            sm:px-6
            sm:py-6
            lg:px-10
          "
        >
          <CustomerConversation
            chatMessages={
              chatMessages
            }
            user={user}
            lang={lang}
            t={t}
            messagesEndRef={
              messagesEndRef
            }
            onReply={onReply}
            onToggleReaction={
              onToggleReaction
            }
            onTogglePin={
              onTogglePin
            }
            onEditMessage={
              onEditMessage
            }
            onDeleteMessage={
              onDeleteMessage
            }
            unreadDividerMessageId={
              unreadDividerMessageId
            }
            searchQuery={
              searchQuery
            }
            searchHighlightedMessageId={
              searchHighlightedMessageId
            }
          />
        </div>
      </div>

      {/* -----------------------------------------------------
       * COMPOSER
       * ----------------------------------------------------- */}

      <div
        className="
          relative
          z-20
          shrink-0
          border-t
          px-4
          pb-3
          pt-2
          sm:px-6
          sm:pb-4
          lg:px-10
        "
        style={{
          background:
            "var(--bg-card)",
          borderColor:
            "var(--border)",
          boxShadow:
            "0 -4px 18px rgba(15, 23, 42, 0.035)",
        }}
      >
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
          "
        >
          <TypingIndicator
            visible={
              isEmployeeTyping
            }
            lang={lang}
          />

          <MessageInput
            typedMessage={
              typedMessage
            }
            setTypedMessage={
              setTypedMessage
            }
            onSendMessage={
              onSendMessage
            }
            attachment={
              attachment
            }
            onAttachmentChange={
              setAttachment
            }
            replyTo={replyTo}
            onCancelReply={
              onCancelReply
            }
            editingMessage={
              editingMessage
            }
            onSaveEdit={
              onSaveEdit
            }
            onCancelEdit={
              onCancelEdit
            }
            onTypingChange={
              handleTypingChange
            }
          />
        </div>
      </div>
    </div>
  );
}

export default SupportConversation;