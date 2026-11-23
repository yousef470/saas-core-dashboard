
import {
  File,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";

function getUserInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function getMessagePreview(chat) {
  const lastMessage =
    chat?.messages?.[
      chat.messages.length - 1
    ];

  const message =
    lastMessage || chat;

  if (!message) {
    return "";
  }

  if (
    message.type === "image"
  ) {
    return "Image";
  }

  if (
    message.type === "file"
  ) {
    return (
      message.attachment?.name ||
      "File"
    );
  }

  if (
    message.type === "location"
  ) {
    return (
      message.location?.name ||
      "Location"
    );
  }

  return (
    message.text ||
    chat?.lastMessage ||
    chat?.message ||
    chat?.email ||
    ""
  );
}

function formatLastMessageTime(
  dateValue,
  lang
) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const now = new Date();

  const sameDay =
    date.toDateString() ===
    now.toDateString();

  if (sameDay) {
    return date.toLocaleTimeString(
      lang === "ar"
        ? "ar-EG"
        : "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  }

  return date.toLocaleDateString(
    lang === "ar"
      ? "ar-EG"
      : "en-US",
    {
      month: "short",
      day: "numeric",
    }
  );
}

function getMessageIconType(
  chat
) {
  const lastMessage =
    chat?.messages?.[
      chat.messages.length - 1
    ];

  if (
    lastMessage?.type ===
    "image"
  ) {
    return "image";
  }

  if (
    lastMessage?.type ===
    "file"
  ) {
    return "file";
  }

  if (
    lastMessage?.type ===
    "location"
  ) {
    return "location";
  }

  return null;
}

function ChatListItem({
  chat,
  isSelected,
  onSelect,
  lang,
  isRtl,
}) {
  const preview =
    getMessagePreview(chat);

  const previewType =
    getMessageIconType(chat);

  const isCustomer =
    chat?.type ===
      "customer" ||
    chat?.role ===
      "customer";

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group w-full px-3 py-2.5 rounded-2xl flex items-center gap-3 border transition-all duration-200 ${
        isRtl
          ? "text-right"
          : "text-left"
      } ${
        isSelected
          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-600/20"
          : "bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 border-slate-200/70 dark:border-slate-800/80 text-slate-800 dark:text-slate-200"
      }`}
    >
      {/* AVATAR */}
      <div className="relative shrink-0">
        {chat.avatar ? (
          <img
            src={chat.avatar}
            alt={chat.name}
            className={`w-10 h-10 rounded-full object-cover border ${
              isSelected
                ? "border-white/30"
                : "border-slate-200 dark:border-slate-700"
            }`}
          />
        ) : (
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
              isSelected
                ? "bg-white/15 text-white"
                : "bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300"
            }`}
          >
            {getUserInitials(
              chat.name
            )}
          </div>
        )}

        {chat.online && (
          <span
            className={`absolute bottom-0 end-0 w-2.5 h-2.5 rounded-full border-2 ${
              isSelected
                ? "bg-emerald-300 border-indigo-600"
                : "bg-emerald-500 border-white dark:border-slate-900"
            }`}
          />
        )}
      </div>

      {/* CONTENT */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 min-w-0">
          <h4
            className={`font-semibold text-xs truncate min-w-0 flex-1 ${
              isSelected
                ? "text-white"
                : "text-slate-900 dark:text-slate-100"
            }`}
          >
            {chat.name}
          </h4>

          {isCustomer && (
            <span
              className={`shrink-0 text-[8px] px-1.5 py-0.5 rounded-full font-semibold ${
                isSelected
                  ? "bg-white/15 text-white"
                  : "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300"
              }`}
            >
              Customer
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 min-w-0 mt-1">
          {previewType ===
            "image" && (
            <ImageIcon
              size={12}
              className={`shrink-0 ${
                isSelected
                  ? "text-indigo-100"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
          )}

          {previewType ===
            "file" && (
            <File
              size={12}
              className={`shrink-0 ${
                isSelected
                  ? "text-indigo-100"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
          )}

          {previewType ===
            "location" && (
            <MapPin
              size={12}
              className={`shrink-0 ${
                isSelected
                  ? "text-indigo-100"
                  : "text-emerald-500 dark:text-emerald-400"
              }`}
            />
          )}

          <p
            className={`text-[10px] truncate min-w-0 ${
              isSelected
                ? "text-indigo-100"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {preview}
          </p>
        </div>
      </div>

      {/* META */}
      <div className="flex flex-col items-end shrink-0 gap-1 self-stretch justify-between py-0.5">
        <span
          className={`text-[9px] whitespace-nowrap ${
            isSelected
              ? "text-indigo-200"
              : "text-slate-400 dark:text-slate-500"
          }`}
        >
          {formatLastMessageTime(
            chat.lastMessageAt,
            lang
          )}
        </span>

        {chat.unread > 0 && (
          <span
            className={`min-w-5 h-5 px-1 rounded-full text-white text-[9px] font-bold flex items-center justify-center ${
              isSelected
                ? "bg-white/20"
                : "bg-indigo-600 shadow-sm"
            }`}
          >
            {chat.unread >
            99
              ? "99+"
              : chat.unread}
          </span>
        )}
      </div>
    </button>
  );
}

export default ChatListItem;
