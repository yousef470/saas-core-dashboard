import { Send, Trash2 } from "lucide-react";

function LeadConversation({
  selectedChat,
  lang,
  t,
  leadReply,
  setLeadReply,
  onSendLeadReply,
  onDeleteLead,
}) {
  if (!selectedChat) {
    return null;
  }

  const translations = t?.chatPage;

  return (
    <>
      {/* Lead Conversation */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
          {translations?.conversation || "Conversation"}
        </label>

        <div className="space-y-3">
          {selectedChat.messages?.length > 0 ? (
            selectedChat.messages.map((msg) => {
              const isMe =
                msg.sender === "admin" ||
                msg.sender === "me";

              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    isMe
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      isMe
                        ? "bg-indigo-600 text-white rounded-br-md shadow-sm"
                        : "bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 text-slate-800 dark:text-slate-200 rounded-bl-md"
                    }`}
                  >
                    <p className="text-xs leading-relaxed whitespace-pre-wrap">
                      {msg.text}
                    </p>

                    <div
                      className={`mt-1.5 text-[9px] ${
                        isMe
                          ? "text-indigo-200"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {msg.createdAt
                        ? new Date(
                            msg.createdAt
                          ).toLocaleString(
                            lang === "ar"
                              ? "ar-EG"
                              : "en-US",
                            {
                              dateStyle: "short",
                              timeStyle: "short",
                            }
                          )
                        : ""}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-6 text-xs text-slate-400 dark:text-slate-500">
              {translations?.conversation ||
                "No messages"}
            </div>
          )}
        </div>
      </div>

      {/* Lead Reply */}
      <form
        onSubmit={onSendLeadReply}
        className="pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2"
      >
        <textarea
          value={leadReply}
          onChange={(e) =>
            setLeadReply(e.target.value)
          }
          placeholder={
            translations?.replyPlaceholder ||
            "Write a reply..."
          }
          rows={2}
          className="flex-1 resize-none px-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
        />

        <button
          type="submit"
          disabled={!leadReply.trim()}
          className="self-end p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-sm shrink-0"
        >
          <Send size={14} />
        </button>
      </form>

      {/* Delete Lead */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onDeleteLead}
          className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-600 text-rose-600 hover:text-white dark:text-rose-400 border border-rose-500/20 text-xs font-bold flex items-center gap-1.5 transition-all"
        >
          <Trash2 size={13} />

          <span>
            {translations?.deleteLead ||
              "Delete Lead"}
          </span>
        </button>
      </div>
    </>
  );
}

export default LeadConversation;