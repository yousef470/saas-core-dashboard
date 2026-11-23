import { useState, useRef, useEffect } from "react";
import {
  Bell,
  Menu,
  Moon,
  Sun,
  Languages,
  LogOut,
  ChevronDown,
  User,
  Settings,
  Home,
  BellRing,
  X,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Avatar from "../ui/Avatar";

function Navbar({ setIsOpen }) {
  const { darkMode, toggleDarkMode, toggleLanguage, lang, t } =
    useTheme();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

  const {
    user,
    logout,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    clearAllNotifications,
  } = useAuth();

  const notifications = user?.notifications || [];
  const navigate = useNavigate();

  const isArabic = lang === "ar";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  const formatTime = (date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) {
      return isArabic ? t.navbar.time.justNow : "Just now";
    }

    if (minutes < 60) {
      return isArabic
        ? `${minutes} ${t.navbar.time.minAgo}`
        : `${minutes} min ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return isArabic
        ? `${hours} ${t.navbar.time.hoursAgo}`
        : `${hours} h ago`;
    }

    const days = Math.floor(hours / 24);

    return isArabic
      ? `${days} ${t.navbar.time.daysAgo}`
      : `${days} d ago`;
  };

  const accountTitle = (() => {
    const jobTitle = String(user?.jobTitle || "").trim();

    if (jobTitle) {
      return jobTitle;
    }

    const role = String(user?.role || "").trim();

    if (role) {
      return role.charAt(0).toUpperCase() + role.slice(1);
    }

    return "";
  })();

  const closeDropdowns = () => {
    setShowNotifications(false);
    setShowUserMenu(false);
  };

  const dropdownAnimation = {
    initial: {
      opacity: 0,
      y: 8,
      scale: 0.98,
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
    exit: {
      opacity: 0,
      y: 8,
      scale: 0.98,
    },
    transition: {
      duration: 0.18,
    },
  };

  return (
    <header
      className="
        relative
        z-50
        h-20
        px-4
        lg:px-8
        flex
        items-center
        justify-between
        bg-white
        dark:bg-slate-900
        shrink-0
        w-full
        transition-colors
        duration-300
      "
    >
      {/* زر القائمة للموبايل */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation menu"
          className="
            lg:hidden
            w-11
            h-11
            shrink-0
            rounded-xl
            flex
            items-center
            justify-center
            border
            text-slate-600
            dark:text-slate-300
          "
          style={{
            background: "var(--bg-main)",
            borderColor: "var(--border)",
          }}
        >
          <Menu size={20} />
        </button>
      </div>

      {/* أدوات النافبار */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* تغيير اللغة */}
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label="Change language"
          className="
            w-10
            h-10
            sm:w-11
            sm:h-11
            shrink-0
            rounded-xl
            flex
            items-center
            justify-center
            border
            dark:text-white
            transition-colors
          "
          style={{
            background: "var(--bg-main)",
            borderColor: "var(--border)",
          }}
        >
          <Languages size={18} />
        </button>

        {/* الوضع الداكن */}
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
          className="
            w-10
            h-10
            sm:w-11
            sm:h-11
            shrink-0
            rounded-xl
            flex
            items-center
            justify-center
            border
            dark:text-white
            transition-colors
          "
          style={{
            background: "var(--bg-main)",
            borderColor: "var(--border)",
          }}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* ==================== Notifications ==================== */}
        <div
          className="relative shrink-0"
          ref={notificationRef}
        >
          <button
            type="button"
            onClick={() => {
              setShowNotifications((previous) => !previous);
              setShowUserMenu(false);
            }}
            aria-label="Toggle notifications"
            aria-expanded={showNotifications}
            className="
              relative
              w-10
              h-10
              sm:w-11
              sm:h-11
              shrink-0
              rounded-xl
              flex
              items-center
              justify-center
              border
              dark:text-white
              transition-all
              hover:scale-105
            "
            style={{
              background: "var(--bg-main)",
              borderColor: "var(--border)",
            }}
          >
            <Bell size={18} />

            {unreadCount > 0 && (
              <span
                className="
                  absolute
                  -top-1
                  -right-1
                  min-w-[18px]
                  h-[18px]
                  px-1
                  rounded-full
                  bg-rose-500
                  text-[10px]
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                "
              >
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                {...dropdownAnimation}
                className="
                  absolute
                  top-full
                  mt-3
                  z-[9999]
                  w-[380px]
                  max-w-[calc(100vw-2rem)]
                  rounded-3xl
                  border
                  shadow-2xl
                  overflow-hidden
                  /* تم ضبط المحاذاة هنا لتناسب الـ RTL والـ LTR بدون خروج عن الشاشة */
                  left-auto
                  right-0
                  rtl:right-auto
                  rtl:left-0
                  max-sm:!fixed
                  max-sm:!left-4
                  max-sm:!right-4
                  max-sm:!w-auto
                "
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border)",
                }}
              >
                {/* عنوان الإشعارات */}
                <div
                  className="p-5 border-b"
                  style={{
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-base dark:text-white">
                        {t.navbar.notifications.title}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1">
                        {unreadCount === 0
                          ? t.navbar.notifications.allCaughtUp
                          : `${unreadCount} ${t.navbar.notifications.unreadCountLabel}`}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={unreadCount === 0}
                      onClick={markAllNotificationsAsRead}
                      className={`
                        shrink-0
                        px-3
                        py-2
                        rounded-xl
                        text-xs
                        font-semibold
                        transition
                        ${
                          unreadCount === 0
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-800"
                            : "bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20"
                        }
                      `}
                    >
                      {t.navbar.notifications.markAllRead}
                    </button>
                  </div>
                </div>

                {/* قائمة الإشعارات */}
                <div className="max-h-[320px] overflow-y-auto">
                  {notifications.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                      <BellRing
                        size={34}
                        className="text-slate-300 mb-3"
                      />

                      <h3 className="font-semibold text-slate-700 dark:text-slate-300">
                        {t.navbar.notifications.noNotifications}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1">
                        {t.navbar.notifications.allCaughtUpDescription}
                      </p>
                    </div>
                  )}

                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => markNotificationAsRead(item.id)}
                      style={{
                        borderColor: "var(--border)",
                      }}
                      className={`
                        mx-3
                        my-2
                        p-4
                        rounded-2xl
                        transition-all
                        cursor-pointer
                        border
                        hover:bg-indigo-500/5
                        ${
                          item.read
                            ? "opacity-60"
                            : "bg-indigo-500/5"
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 shrink-0 rounded-xl bg-indigo-500/10">
                          <BellRing
                            size={14}
                            className="text-indigo-500"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-white break-words">
                            {item.title}
                          </p>

                          <p className="text-xs text-slate-500 mt-1 whitespace-normal break-words">
                            {item.message}
                          </p>

                          <p className="text-[11px] text-slate-400 mt-2">
                            {formatTime(item.createdAt)}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label="Delete notification"
                          onClick={(event) => {
                            event.stopPropagation();
                            deleteNotification(item.id);
                          }}
                          className="
                            shrink-0
                            p-1
                            rounded-lg
                            text-slate-400
                            hover:text-red-500
                            transition-colors
                          "
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* مسح الإشعارات */}
                <div
                  className="p-4 border-t"
                  style={{
                    borderColor: "var(--border)",
                  }}
                >
                  <button
                    type="button"
                    disabled={notifications.length === 0}
                    onClick={clearAllNotifications}
                    className={`
                      w-full
                      h-11
                      rounded-xl
                      font-semibold
                      transition-all
                      ${
                        notifications.length === 0
                          ? "bg-slate-300 text-slate-500 cursor-not-allowed dark:bg-slate-800"
                          : "bg-red-500 text-white hover:bg-red-600"
                      }
                    `}
                  >
                    {t.navbar.notifications.clearAll}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==================== User Account ==================== */}
        <div
          className="
            relative
            shrink-0
            pl-2
            sm:pl-3
            border-l
            ml-1
            sm:ml-2
            rtl:pr-2
            sm:rtl:pr-3
            rtl:pl-0
            rtl:border-r
            rtl:border-l-0
            rtl:mr-1
            sm:rtl:mr-2
            rtl:ml-0
          "
          style={{
            borderColor: "var(--border)",
          }}
          ref={userMenuRef}
        >
          <button
            type="button"
            onClick={() => {
              setShowUserMenu((previous) => !previous);
              setShowNotifications(false);
            }}
            aria-label="Toggle account menu"
            aria-expanded={showUserMenu}
            className="
              flex
              items-center
              gap-2
              sm:gap-3
              px-1
              sm:px-2
              py-1.5
              rounded-2xl
              transition-all
              hover:bg-slate-100
              dark:hover:bg-white/[0.04]
            "
          >
            {/* بيانات المستخدم */}
            <div className="hidden sm:block min-w-0 text-right rtl:text-left">
              <p className="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                {user?.name || t.navbar.userMenu.guest}
              </p>

              <p className="text-[10px] text-slate-500 whitespace-nowrap">
                {accountTitle}
              </p>
            </div>

            {/* صورة المستخدم */}
            <div className="w-9 h-9 shrink-0">
              <Avatar
                src={user?.avatar}
                name={user?.name}
                size={36}
                className="!w-9 !h-9 shrink-0 rounded-full object-cover"
              />
            </div>

            <ChevronDown
              size={16}
              className={`
                hidden
                sm:block
                shrink-0
                text-slate-500
                transition-transform
                ${
                  showUserMenu
                    ? "rotate-180"
                    : ""
                }
              `}
            />
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                {...dropdownAnimation}
                className="
                  absolute
                  top-full
                  mt-3
                  z-[9999]
                  w-64
                  max-w-[calc(100vw-2rem)]
                  rounded-3xl
                  border
                  shadow-2xl
                  overflow-hidden
                  /* تم ضبط المحاذاة هنا لتتجاوب مع وضع الـ RTL والـ LTR بدقة وتمنع الخروج عن الشاشة */
                  left-auto
                  right-0
                  rtl:right-auto
                  rtl:left-0
                  max-sm:!fixed
                  max-sm:!left-4
                  max-sm:!right-4
                  max-sm:!w-auto
                "
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border)",
                }}
              >
                {/* بيانات الحساب */}
                <div
                  className="p-5 border-b"
                  style={{
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 shrink-0">
                      <Avatar
                        src={user?.avatar}
                        name={user?.name}
                        size={48}
                        className="!w-12 !h-12 shrink-0 rounded-full border object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm text-slate-900 dark:text-white break-words">
                        {user?.name || t.navbar.userMenu.guestUser}
                      </p>

                      <p className="text-xs text-slate-500 break-all mt-1">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* روابط الحساب */}
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/");
                      closeDropdowns();
                    }}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-100
                      dark:hover:bg-white/[0.04]
                      transition-all
                      text-sm
                      text-slate-700
                      dark:text-white
                    "
                  >
                    <Home size= {16} className="shrink-0" />
                    <span>{t.navbar.userMenu.landing}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/dashboard/profile");
                      closeDropdowns();
                    }}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-100
                      dark:hover:bg-white/[0.04]
                      transition-all
                      text-sm
                      text-slate-700
                      dark:text-white
                    "
                  >
                    <User size={16} className="shrink-0" />
                    <span>{t.navbar.userMenu.profile}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/dashboard/settings");
                      closeDropdowns();
                    }}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-100
                      dark:hover:bg-white/[0.04]
                      transition-all
                      text-sm
                      text-slate-700
                      dark:text-white
                    "
                  >
                    <Settings size={16} className="shrink-0" />
                    <span>{t.navbar.userMenu.settings}</span>
                  </button>

                  <button
                    type="button"
                    onClick={logout}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-red-500/10
                      text-red-500
                      transition-all
                      text-sm
                    "
                  >
                    <LogOut size={16} className="shrink-0" />
                    <span>{t.navbar.userMenu.logout}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default Navbar;