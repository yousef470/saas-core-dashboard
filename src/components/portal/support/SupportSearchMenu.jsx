import {
  Search,
  ChevronUp,
  ChevronDown,
  X,
} from "lucide-react";

function getSearchSnippet(message, isArabic) {
  if (!message) {
    return "";
  }

  if (message.text?.trim()) {
    return message.text.trim();
  }

  if (message.attachment?.name) {
    return message.attachment.name;
  }

  if (message.location?.name) {
    return message.location.name;
  }

  return isArabic ? "رسالة" : "Message";
}

function SupportSearchMenu({
  selectedEmployee,
  user,
  isArabic,
  searchQuery,
  searchMatches,
  safeSearchResultIndex,
  searchInputRef,
  searchMenuRef,
  showChatSearch,
  onClose,
  onSearchChange,
  onNavigateSearchResult,
  onJumpToSearchResult,
  searchResultCount,
}) {
  if (!showChatSearch) {
    return null;
  }

  return (
    <div
      ref={searchMenuRef}
      className="
        absolute
        end-4
        top-full
        z-50
        mt-2
        w-[min(420px,calc(100vw-32px))]
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-3
        shadow-2xl
        dark:border-slate-700
        dark:bg-slate-900
        sm:end-6
        lg:end-8
      "
    >
      <div
        className="
          flex
          items-center
          gap-2
        "
      >
        <div
          className="
            relative
            min-w-0
            flex-1
          "
        >
          <Search
            size={15}
            className="
              pointer-events-none
              absolute
              start-3
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder={
              isArabic
                ? "ابحث داخل المحادثة..."
                : "Search in conversation..."
            }
            className="
              h-10
              w-full
              rounded-xl
              border
              border-slate-200
              bg-slate-50
              ps-9
              pe-3
              text-sm
              text-slate-800
              outline-none
              placeholder:text-slate-400
              focus:border-indigo-400
              dark:border-slate-700
              dark:bg-slate-950
              dark:text-slate-100
              dark:placeholder:text-slate-500
              dark:focus:border-indigo-500
            "
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-xl
            text-slate-400
            transition-colors
            hover:bg-slate-100
            hover:text-slate-700
            dark:hover:bg-slate-800
            dark:hover:text-white
          "
          aria-label={
            isArabic
              ? "إغلاق البحث"
              : "Close search"
          }
        >
          <X size={16} />
        </button>
      </div>

      <div
        className="
          mt-2
          flex
          items-center
          justify-between
          gap-2
        "
      >
        <span
          className="
            text-[11px]
            text-slate-500
            dark:text-slate-400
          "
        >
          {searchResultCount
            ? isArabic
              ? `${safeSearchResultIndex + 1} من ${searchResultCount}`
              : `${safeSearchResultIndex + 1} of ${searchResultCount}`
            : isArabic
              ? "لا توجد نتائج"
              : "No results"}
        </span>

        <div
          className="
            flex
            items-center
            gap-1
          "
        >
          <button
            type="button"
            onClick={() =>
              onNavigateSearchResult(-1)
            }
            disabled={!searchResultCount}
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              text-slate-500
              transition-colors
              hover:bg-slate-100
              disabled:cursor-not-allowed
              disabled:opacity-40
              dark:text-slate-300
              dark:hover:bg-slate-800
            "
            title={
              isArabic
                ? "النتيجة السابقة"
                : "Previous result"
            }
          >
            <ChevronUp size={16} />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigateSearchResult(1)
            }
            disabled={!searchResultCount}
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              text-slate-500
              transition-colors
              hover:bg-slate-100
              disabled:cursor-not-allowed
              disabled:opacity-40
              dark:text-slate-300
              dark:hover:bg-slate-800
            "
            title={
              isArabic
                ? "النتيجة التالية"
                : "Next result"
            }
          >
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {searchMatches.length > 0 && (
        <div
          className="
            mt-2
            max-h-64
            space-y-1
            overflow-y-auto
            custom-scrollbar
          "
        >
          {searchMatches.map(
            (message, index) => {
              const isCurrent =
                index ===
                safeSearchResultIndex;

              return (
                <button
                  key={message.id}
                  type="button"
                  onClick={() =>
                    onJumpToSearchResult(index)
                  }
                  className={`
                    w-full
                    rounded-xl
                    border
                    px-3
                    py-2.5
                    text-start
                    transition-colors
                    ${
                      isCurrent
                        ? "border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-950/40"
                        : "border-slate-200 bg-slate-50 hover:border-indigo-200 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30"
                    }
                  `}
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-2
                    "
                  >
                    <span
                      className="
                        text-[10px]
                        font-semibold
                        text-indigo-500
                        dark:text-indigo-400
                      "
                    >
                      {String(
                        message.senderId,
                      ) === String(user?.id)
                        ? isArabic
                          ? "أنت"
                          : "You"
                        : selectedEmployee.name ||
                          (isArabic
                            ? "الدعم"
                            : "Support")}
                    </span>

                    <span
                      className="
                        shrink-0
                        text-[9px]
                        text-slate-400
                      "
                    >
                      {message.createdAt
                        ? new Date(
                            message.createdAt,
                          ).toLocaleTimeString(
                            isArabic
                              ? "ar-EG"
                              : "en-US",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )
                        : ""}
                    </span>
                  </div>

                  <p
                    className="
                      mt-1
                      truncate
                      text-xs
                      text-slate-600
                      dark:text-slate-300
                    "
                  >
                    {getSearchSnippet(
                      message,
                      isArabic,
                    )}
                  </p>
                </button>
              );
            },
          )}
        </div>
      )}
    </div>
  );
}

export default SupportSearchMenu;