import {
  Mail,
  Calendar,
} from "lucide-react";

function LeadDetails({
  selectedChat,
  t,
  onUpdateStatus,
}) {
  if (!selectedChat) {
    return null;
  }

  return (
    <>
      {/* Lead Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
            <Mail
              size={12}
              className="inline mr-1"
            />{" "}
            {t.chatPage.email}
          </span>

          <span className="text-xs font-medium block truncate mt-0.5 text-slate-800 dark:text-slate-200">
            {selectedChat.email || "-"}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
            <Calendar
              size={12}
              className="inline mr-1"
            />{" "}
            {t.chatPage.createdAt}
          </span>

          <span className="text-xs font-medium block mt-0.5 text-slate-800 dark:text-slate-200">
            {selectedChat.createdAt
              ? new Date(
                  selectedChat.createdAt
                ).toLocaleString()
              : "-"}
          </span>
        </div>
      </div>

      {/* Lead Status */}
      <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
        <div>
          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-0.5">
            {t.chatPage.dealStage}
          </label>

          <span className="text-[11px] text-slate-700 dark:text-slate-300">
            {selectedChat.status ||
              t.chatPage.filters.newLead}
          </span>
        </div>

        <select
          value={selectedChat.status || "New Lead"}
          onChange={(e) =>
            onUpdateStatus(e.target.value)
          }
          className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="New Lead">
            {t.chatPage.filters.newLead}
          </option>

          <option value="Contacted">
            {t.chatPage.filters.contacted}
          </option>

          <option value="Interested">
            {t.chatPage.filters.interested}
          </option>

          <option value="Customer">
            {t.chatPage.filters.customer}
          </option>

          <option value="Rejected">
            {t.chatPage.filters.rejected}
          </option>
        </select>
      </div>
    </>
  );
}

export default LeadDetails;