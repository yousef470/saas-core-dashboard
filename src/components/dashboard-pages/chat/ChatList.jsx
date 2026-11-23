import ChatListItem from "./ChatListItem";

function ChatList({
  chats = [],
  selectedChat,
  onSelectChat,
  lang,
  isRtl,
}) {
  return (
    <div className="flex-1 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
      {chats.length === 0 ? (
        <div className="text-center py-16 space-y-2 text-slate-400 dark:text-slate-500">
          <h3 className="font-bold text-sm">
            No results
          </h3>
        </div>
      ) : (
        chats.map((chat) => {
          const isSelected =
            String(selectedChat?.id) ===
            String(chat.id);

          return (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isSelected={isSelected}
              onSelect={() =>
                onSelectChat(chat.id)
              }
              lang={lang}
              isRtl={isRtl}
            />
          );
        })
      )}
    </div>
  );
}

export default ChatList;