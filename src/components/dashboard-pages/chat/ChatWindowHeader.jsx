import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import {
  Trash2,
  MoreVertical,
  User,
  Crown,
  ArrowLeft,
  Search,
  ChevronUp,
  ChevronDown,
  X,
  UsersRound,
} from "lucide-react";

import ChatPresenceStatus from "./ChatPresenceStatus";

function getUserInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function getSearchableText(message) {
  return [
    message?.text || "",
    message?.attachment?.name || "",
    message?.location?.name || "",
  ]
    .join(" ")
    .toLowerCase();
}

function ChatWindowHeader({
  selectedChat,
  activeCategory,
  t,
  lang,
  presence,
  onDeleteConversation,
  onBackToList,
  chatMessages = [],
  onSearchQueryChange,
  onSearchResult,

  isPrivilegedCustomerViewer,
  customerConversationMode,
  selectedCustomerEmployeeId,
  customerEmployeeChats = [],
  onSelectCustomerConversation,
}) {
  const [showMenu, setShowMenu] = useState(false);

  const [showEmployeeChats, setShowEmployeeChats] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [searchResultIndex, setSearchResultIndex] =
    useState(0);

  const [menuPosition, setMenuPosition] =
    useState(null);

  const menuRef = useRef(null);

  const menuButtonRef = useRef(null);

  const searchInputRef = useRef(null);

  const name = selectedChat?.name || "";

  const email = selectedChat?.email || "";

  const avatar = selectedChat?.avatar;

  const online =
    presence?.online ?? selectedChat?.online;

  const role = selectedChat?.role;

  const plan = selectedChat?.plan;

  const company = selectedChat?.company;

  const selectedCustomerEmployee =
    customerEmployeeChats.find(
      (employee) =>
        String(employee.id) ===
        String(selectedCustomerEmployeeId),
    );

  const messages = useMemo(
    () =>
      Array.isArray(chatMessages)
        ? chatMessages
        : [],
    [chatMessages],
  );

  const searchMatches = useMemo(() => {
    const query = searchQuery
      .trim()
      .toLowerCase();

    if (!query) {
      return [];
    }

    return messages.filter((message) =>
      getSearchableText(message).includes(
        query,
      ),
    );
  }, [messages, searchQuery]);

  const currentSearchIndex =
    searchMatches.length
      ? Math.min(
          searchResultIndex,
          searchMatches.length - 1,
        )
      : 0;

  const isLead =
    activeCategory === "leads";

  const isCustomer =
    selectedChat?.type === "customer" ||
    role === "customer";

  const getSubtitle = () => {
    if (isLead) {
      return (
        t?.chatPage?.leadRecord ||
        "Lead record"
      );
    }

    if (isCustomer) {
      return (
        company ||
        plan ||
        email ||
        t?.chatPage?.liveChat ||
        "Live chat"
      );
    }

    return (
      email ||
      role ||
      t?.chatPage?.liveChat ||
      "Live chat"
    );
  };

  const closeMenu = useCallback(() => {
    setShowMenu(false);

    setMenuPosition(null);

    setSearchQuery("");

    setSearchResultIndex(0);

    onSearchQueryChange?.("");

    onSearchResult?.(null);
  }, [
    onSearchQueryChange,
    onSearchResult,
  ]);

  const openMenu = () => {
    if (showMenu) {
      closeMenu();

      return;
    }

    const button = menuButtonRef.current;

    if (!button) {
      return;
    }

    const rect =
      button.getBoundingClientRect();

    const menuWidth = Math.min(
      360,
      window.innerWidth - 24,
    );

    const menuHeight = 250;

    let left =
      rect.right - menuWidth;

    let top =
      rect.bottom + 8;

    if (left < 12) {
      left = 12;
    }

    if (
      left + menuWidth >
      window.innerWidth - 12
    ) {
      left =
        window.innerWidth -
        menuWidth -
        12;
    }

    if (
      top + menuHeight >
      window.innerHeight - 12
    ) {
      top =
        rect.top -
        menuHeight -
        8;
    }

    if (top < 12) {
      top = 12;
    }

    setMenuPosition({
      top,
      left,
      width: menuWidth,
    });

    setShowMenu(true);

    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const handleSearchChange = (
    event,
  ) => {
    const value =
      event.target.value;

    const query = value
      .trim()
      .toLowerCase();

    const nextMatches = query
      ? messages.filter((message) =>
          getSearchableText(
            message,
          ).includes(query),
        )
      : [];

    setSearchQuery(value);

    setSearchResultIndex(0);

    onSearchQueryChange?.(value);

    onSearchResult?.(
      nextMatches[0]?.id || null,
    );
  };

  const goToSearchResult =
    useCallback(
      (direction) => {
        if (
          !searchMatches.length
        ) {
          return;
        }

        let nextIndex =
          currentSearchIndex +
          direction;

        if (
          nextIndex >=
          searchMatches.length
        ) {
          nextIndex = 0;
        }

        if (nextIndex < 0) {
          nextIndex =
            searchMatches.length - 1;
        }

        setSearchResultIndex(
          nextIndex,
        );

        onSearchResult?.(
          searchMatches[nextIndex]
            ?.id || null,
        );
      },
      [
        currentSearchIndex,
        onSearchResult,
        searchMatches,
      ],
    );

  useEffect(() => {
    if (!showMenu) {
      return undefined;
    }

    const handleOutsideClick = (
      event,
    ) => {
      const target =
        event.target;

      if (
        menuRef.current?.contains(
          target,
        ) ||
        menuButtonRef.current?.contains(
          target,
        )
      ) {
        return;
      }

      closeMenu();
    };

    const handleKeyDown = (
      event,
    ) => {
      if (event.key === "Escape") {
        closeMenu();

        return;
      }

      if (
        event.key === "Enter" &&
        searchMatches.length
      ) {
        event.preventDefault();

        goToSearchResult(
          event.shiftKey ? -1 : 1,
        );
      }
    };

    const handleViewportChange =
      () => {
        const button =
          menuButtonRef.current;

        if (!button) {
          return;
        }

        const rect =
          button.getBoundingClientRect();

        const menuWidth = Math.min(
          360,
          window.innerWidth - 24,
        );

        const menuHeight = 250;

        let left =
          rect.right -
          menuWidth;

        let top =
          rect.bottom + 8;

        if (left < 12) {
          left = 12;
        }

        if (
          left + menuWidth >
          window.innerWidth - 12
        ) {
          left =
            window.innerWidth -
            menuWidth -
            12;
        }

        if (
          top + menuHeight >
          window.innerHeight - 12
        ) {
          top =
            rect.top -
            menuHeight -
            8;
        }

        if (top < 12) {
          top = 12;
        }

        setMenuPosition({
          top,
          left,
          width: menuWidth,
        });
      };

    document.addEventListener(
      "mousedown",
      handleOutsideClick,
    );

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    window.addEventListener(
      "resize",
      handleViewportChange,
    );

    window.addEventListener(
      "scroll",
      handleViewportChange,
      true,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick,
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      window.removeEventListener(
        "resize",
        handleViewportChange,
      );

      window.removeEventListener(
        "scroll",
        handleViewportChange,
        true,
      );
    };
  }, [
    closeMenu,
    goToSearchResult,
    searchMatches.length,
    showMenu,
  ]);

  if (!selectedChat) {
    return null;
  }

  const searchMenu =
    showMenu && menuPosition
      ? createPortal(
          <div
            ref={menuRef}
            dir={langSafeDirection(lang)}
            className="
              fixed
              z-[100000]
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-3
              shadow-2xl
              dark:border-slate-700
              dark:bg-slate-900
            "
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
            }}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Search
                  size={14}
                  className="text-indigo-500"
                />

                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {lang === "ar"
                    ? "البحث في المحادثة"
                    : "Search conversation"}
                </span>
              </div>

              <button
                type="button"
                onClick={closeMenu}
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-lg
                  text-slate-400
                  transition-colors
                  hover:bg-slate-100
                  hover:text-slate-700
                  dark:hover:bg-slate-800
                  dark:hover:text-slate-200
                "
                aria-label={
                  lang === "ar"
                    ? "إغلاق"
                    : "Close"
                }
              >
                <X size={14} />
              </button>
            </div>

            <div className="relative">
              <Search
                size={14}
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
                value={searchQuery}
                onChange={
                  handleSearchChange
                }
                placeholder={
                  t?.chatPage
                    ?.searchPlaceholder ||
                  (lang === "ar"
                    ? "ابحث عن رسالة..."
                    : "Search messages...")
                }
                className="
                  h-9
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  ps-9
                  pe-3
                  text-xs
                  text-slate-800
                  outline-none
                  transition-colors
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

            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[10px] text-slate-400 dark:text-slate-500">
                {searchMatches.length
                  ? `${currentSearchIndex + 1} / ${searchMatches.length}`
                  : lang === "ar"
                    ? "لا توجد نتائج"
                    : "No results"}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    goToSearchResult(
                      -1,
                    )
                  }
                  disabled={
                    !searchMatches.length
                  }
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-lg
                    text-slate-400
                    transition-colors
                    hover:bg-slate-100
                    hover:text-slate-700
                    disabled:cursor-not-allowed
                    disabled:opacity-35
                    dark:hover:bg-slate-800
                    dark:hover:text-slate-200
                  "
                  title={
                    lang === "ar"
                      ? "النتيجة السابقة"
                      : "Previous result"
                  }
                >
                  <ChevronUp size={14} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goToSearchResult(
                      1,
                    )
                  }
                  disabled={
                    !searchMatches.length
                  }
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-lg
                    text-slate-400
                    transition-colors
                    hover:bg-slate-100
                    hover:text-slate-700
                    disabled:cursor-not-allowed
                    disabled:opacity-35
                    dark:hover:bg-slate-800
                    dark:hover:text-slate-200
                  "
                  title={
                    lang === "ar"
                      ? "النتيجة التالية"
                      : "Next result"
                  }
                >
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            {searchMatches.length >
              0 && (
              <div className="mt-2 max-h-32 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950/70">
                {searchMatches
                  .slice(0, 5)
                  .map(
                    (
                      message,
                      index,
                    ) => (
                      <button
                        key={
                          message.id
                        }
                        type="button"
                        onClick={() => {
                          setSearchResultIndex(
                            index,
                          );

                          onSearchResult?.(
                            message.id,
                          );
                        }}
                        className={`block w-full truncate rounded-lg px-2.5 py-2 text-start text-[10px] transition-colors ${
                          index ===
                          currentSearchIndex
                            ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                            : "text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900"
                        }`}
                      >
                        {message.text ||
                          message
                            .attachment
                            ?.name ||
                          message
                            .location
                            ?.name ||
                          (lang === "ar"
                            ? "رسالة"
                            : "Message")}
                      </button>
                    ),
                  )}
              </div>
            )}

            <p className="mt-2 text-[9px] text-slate-400 dark:text-slate-500">
              {lang === "ar"
                ? "Enter للنتيجة التالية • Shift + Enter للسابقة"
                : "Enter for next • Shift + Enter for previous"}
            </p>
          </div>,
          document.documentElement,
        )
      : null;

  return (
    <>
      <div className="relative flex items-center gap-3 bg-white px-4 py-3.5 dark:bg-slate-950 sm:px-5">
        {/* BACK BUTTON */}
        <button
          type="button"
          onClick={onBackToList}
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
            hover:text-slate-800
            dark:hover:bg-slate-800
            dark:hover:text-slate-200
          "
          aria-label={
            t?.chatPage?.back ||
            "Back to conversations"
          }
          title={
            t?.chatPage?.back ||
            "Back to conversations"
          }
        >
          <ArrowLeft
            size={17}
            className="rtl:rotate-180"
          />
        </button>

        {/* USER INFO */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {/* AVATAR */}
          <div className="relative shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="
                  h-11
                  w-11
                  rounded-full
                  border
                  border-slate-200
                  object-cover
                  dark:border-slate-700
                "
              />
            ) : (
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full text-xs font-bold ${
                  isCustomer
                    ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {getUserInitials(name)}
              </div>
            )}

            {!isLead && (
              <span
                className={`absolute bottom-0 end-0 h-3 w-3 rounded-full border-2 border-white dark:border-slate-950 ${
                  online
                    ? "bg-emerald-500"
                    : "bg-slate-400 dark:bg-slate-600"
                }`}
              />
            )}
          </div>

          {/* TEXT */}
          <div className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {name}
              </h2>

              {/* OWNER CHAT LABEL */}
              {isCustomer &&
                isPrivilegedCustomerViewer &&
                customerConversationMode ===
                  "owner" && (
                  <span
                    className="
                      inline-flex
                      shrink-0
                      items-center
                      gap-1
                      rounded-full
                      bg-indigo-50
                      px-1.5
                      py-0.5
                      text-[8px]
                      font-semibold
                      text-indigo-600
                      dark:bg-indigo-950/40
                      dark:text-indigo-300
                    "
                  >
                    <Crown size={9} />

                    {lang === "ar"
                      ? "Owner Chat"
                      : "Owner Chat"}
                  </span>
                )}

              {/* EMPLOYEE CHAT LABEL */}
              {isCustomer &&
                isPrivilegedCustomerViewer &&
                customerConversationMode ===
                  "employee" &&
                selectedCustomerEmployee && (
                  <span
                    className="
                      inline-flex
                      shrink-0
                      items-center
                      gap-1
                      rounded-full
                      bg-slate-100
                      px-1.5
                      py-0.5
                      text-[8px]
                      font-semibold
                      text-slate-600
                      dark:bg-slate-800
                      dark:text-slate-300
                    "
                  >
                    <User size={9} />

                    {
                      selectedCustomerEmployee.name
                    }
                  </span>
                )}

              {/* CUSTOMER LABEL */}
              {isCustomer && (
                <span
                  className="
                    inline-flex
                    shrink-0
                    items-center
                    gap-1
                    rounded-full
                    bg-indigo-50
                    px-1.5
                    py-0.5
                    text-[8px]
                    font-semibold
                    text-indigo-600
                    dark:bg-indigo-950/40
                    dark:text-indigo-300
                  "
                >
                  <User size={9} />

                  {lang === "ar"
                    ? "عميل"
                    : "Customer"}
                </span>
              )}

              {/* PREMIUM LABEL */}
              {activeCategory ===
                "premium" && (
                <span
                  className="
                    inline-flex
                    shrink-0
                    items-center
                    gap-1
                    rounded-full
                    bg-amber-50
                    px-1.5
                    py-0.5
                    text-[8px]
                    font-semibold
                    text-amber-600
                    dark:bg-amber-950/30
                    dark:text-amber-400
                  "
                >
                  <Crown size={9} />

                  Premium
                </span>
              )}
            </div>

            <div className="mt-0.5 flex min-w-0 items-center gap-2">
              {!isLead && (
                <ChatPresenceStatus
                  presence={presence}
                  lang={lang}
                />
              )}

              <span className="h-1 w-1 shrink-0 rounded-full bg-slate-300 dark:bg-slate-700" />

              <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                {getSubtitle()}
              </p>
            </div>

            {isCustomer &&
              plan && (
                <p className="mt-0.5 truncate text-[9px] text-slate-400 dark:text-slate-500">
                  {lang === "ar"
                    ? `الخطة: ${plan}`
                    : `Plan: ${plan}`}
                </p>
              )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex shrink-0 items-center gap-1">
          {/* CUSTOMER / OWNER / ADMIN ACTIONS */}
          {!isLead && (
            <>
              {/* EMPLOYEE CHATS BUTTON */}
              {isCustomer &&
                isPrivilegedCustomerViewer && (
                  <button
                    type="button"
                    onClick={() =>
                      setShowEmployeeChats(
                        (current) =>
                          !current,
                      )
                    }
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      showEmployeeChats
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    }`}
                    title={
                      lang === "ar"
                        ? "محادثات الموظفين"
                        : "Employee chats"
                    }
                    aria-label={
                      lang === "ar"
                        ? "محادثات الموظفين"
                        : "Employee chats"
                    }
                    aria-expanded={
                      showEmployeeChats
                    }
                  >
                    <UsersRound
                      size={17}
                    />
                  </button>
                )}

              {/* SEARCH / CONVERSATION OPTIONS */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={openMenu}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  showMenu
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                }`}
                title={
                  lang === "ar"
                    ? "خيارات المحادثة"
                    : "Conversation options"
                }
                aria-label={
                  lang === "ar"
                    ? "خيارات المحادثة"
                    : "Conversation options"
                }
                aria-expanded={
                  showMenu
                }
              >
                <MoreVertical
                  size={17}
                />
              </button>
            </>
          )}

          {/* DELETE CONVERSATION */}
          {!isLead &&
            onDeleteConversation && (
              <button
                type="button"
                onClick={
                  onDeleteConversation
                }
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-lg
                  text-slate-400
                  transition-colors
                  hover:bg-rose-500/10
                  hover:text-rose-500
                "
                title={
                  t?.chatPage
                    ?.deleteLead ||
                  (lang === "ar"
                    ? "حذف المحادثة"
                    : "Delete conversation")
                }
                aria-label={
                  lang === "ar"
                    ? "حذف المحادثة"
                    : "Delete conversation"
                }
              >
                <Trash2
                  size={16}
                />
              </button>
            )}
        </div>

        {/* EMPLOYEE CHAT SELECTOR */}
        {showEmployeeChats &&
          isCustomer &&
          isPrivilegedCustomerViewer && (
            <div
              className="
                absolute
                top-full
                end-4
                z-[100001]
                mt-2
                w-72
                max-w-[calc(100vw-2rem)]
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-2xl
                dark:border-slate-700
                dark:bg-slate-900
              "
            >
              {/* HEADER */}
              <div className="border-b border-slate-100 px-3 py-3 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {lang === "ar"
                    ? "محادثات العميل"
                    : "Customer conversations"}
                </div>

                <div className="mt-0.5 text-[9px] text-slate-400 dark:text-slate-500">
                  {lang === "ar"
                    ? "اختر المحادثة التي تريد عرضها"
                    : "Choose a conversation to view"}
                </div>
              </div>

              {/* OWNER CHAT */}
              <button
                type="button"
                onClick={() => {
                  onSelectCustomerConversation?.(
                    "owner",
                  );

                  setShowEmployeeChats(
                    false,
                  );
                }}
                className={`flex w-full items-center gap-3 px-3 py-3 text-start transition-colors ${
                  customerConversationMode ===
                  "owner"
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300">
                  <Crown
                    size={15}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold">
                    {lang === "ar"
                      ? "محادثة الـ Owner"
                      : "Owner Chat"}
                  </div>

                  <div className="mt-0.5 text-[9px] text-slate-400 dark:text-slate-500">
                    {lang === "ar"
                      ? "محادثة مباشرة مع العميل"
                      : "Direct conversation with customer"}
                  </div>
                </div>

                {customerConversationMode ===
                  "owner" && (
                  <span className="text-emerald-500">
                    ✓
                  </span>
                )}
              </button>

              {/* EMPLOYEE CHATS */}
              {customerEmployeeChats.length >
              0 ? (
                customerEmployeeChats.map(
                  (employee) => {
                    const isSelected =
                      customerConversationMode ===
                        "employee" &&
                      String(
                        selectedCustomerEmployeeId,
                      ) ===
                        String(
                          employee.id,
                        );

                    return (
                      <button
                        key={
                          employee.id
                        }
                        type="button"
                        onClick={() => {
                          onSelectCustomerConversation?.(
                            "employee",
                            employee.id,
                          );

                          setShowEmployeeChats(
                            false,
                          );
                        }}
                        className={`flex w-full items-center gap-3 border-t border-slate-100 px-3 py-3 text-start transition-colors dark:border-slate-800 ${
                          isSelected
                            ? "bg-slate-50 text-indigo-700 dark:bg-slate-800/70 dark:text-indigo-300"
                            : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                        }`}
                      >
                        {/* EMPLOYEE AVATAR */}
                        {employee.avatar ? (
                          <img
                            src={
                              employee.avatar
                            }
                            alt={
                              employee.name
                            }
                            className="
                              h-9
                              w-9
                              shrink-0
                              rounded-xl
                              object-cover
                            "
                          />
                        ) : (
                          <div
                            className="
                              flex
                              h-9
                              w-9
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              bg-slate-100
                              text-slate-600
                              dark:bg-slate-800
                              dark:text-slate-300
                            "
                          >
                            <User
                              size={15}
                            />
                          </div>
                        )}

                        {/* EMPLOYEE INFO */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-semibold">
                              {
                                employee.name
                              }
                            </span>

                            {employee.isPrimary && (
                              <span
                                className="
                                  shrink-0
                                  rounded-full
                                  bg-amber-50
                                  px-1.5
                                  py-0.5
                                  text-[8px]
                                  font-semibold
                                  text-amber-600
                                  dark:bg-amber-950/30
                                  dark:text-amber-400
                                "
                              >
                                {lang ===
                                "ar"
                                  ? "أساسي"
                                  : "Primary"}
                              </span>
                            )}
                          </div>

                          <div className="mt-0.5 text-[9px] text-slate-400 dark:text-slate-500">
                            {employee.hasConversation
                              ? lang ===
                                "ar"
                                ? "محادثة موجودة"
                                : "Conversation available"
                              : lang ===
                                  "ar"
                                ? "لا توجد رسائل بعد"
                                : "No messages yet"}
                          </div>
                        </div>

                        {/* SELECTED */}
                        {isSelected && (
                          <span className="text-emerald-500">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  },
                )
              ) : (
                <div className="px-3 py-4 text-center text-[10px] text-slate-400 dark:text-slate-500">
                  {lang === "ar"
                    ? "لا يوجد موظفون معيّنون لهذا العميل"
                    : "No assigned employees for this customer"}
                </div>
              )}
            </div>
          )}
      </div>

      {searchMenu}
    </>
  );
}

function langSafeDirection(lang) {
  return lang === "ar"
    ? "rtl"
    : "ltr";
}

export default ChatWindowHeader;