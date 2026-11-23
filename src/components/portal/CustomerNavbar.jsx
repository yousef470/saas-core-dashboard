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
  Home,
  BellRing,
  X,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import Avatar from "../ui/Avatar";

function CustomerNavbar({ setIsOpen }) {
  const { darkMode, toggleDarkMode, toggleLanguage, lang, t } = useTheme();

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

  const navigate = useNavigate();

  const notifications = user?.notifications || [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }

      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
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
      return lang === "ar" ? t.navbar.time.justNow : "Just now";
    }

    if (minutes < 60) {
      return lang === "ar"
        ? `${minutes} ${t.navbar.time.minAgo}`
        : `${minutes} min ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return lang === "ar"
        ? `${hours} ${t.navbar.time.hoursAgo}`
        : `${hours} h ago`;
    }

    const days = Math.floor(hours / 24);

    return lang === "ar"
      ? `${days} ${t.navbar.time.daysAgo}`
      : `${days} ${t.navbar.time.daysAgo}`;
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
  };

  return (
    <header
      className="
        relative
        z-50
        h-20
        shrink-0
        w-full
        px-4
        sm:px-5
        lg:px-8
        flex
        items-center
        justify-between
        transition-colors
        duration-300
      "
      style={{
        background: "var(--bg-card)",
        borderBottom:
          "1px solid color-mix(in srgb, var(--border) 45%, transparent)",
      }}
    >
      {/* Mobile Menu */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => setIsOpen?.(true)}
          className="
            lg:hidden
            w-10
            h-10
            rounded-xl
            flex
            items-center
            justify-center
            transition-all
            hover:bg-slate-500/10
          "
          style={{
            color: "var(--text-muted)",
            background: "var(--bg-main)",
          }}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Language */}
        <button
          type="button"
          onClick={toggleLanguage}
          className="
            w-10
            h-10
            rounded-xl
            flex
            items-center
            justify-center
            transition-all
            hover:bg-slate-500/10
            hover:scale-[1.03]
          "
          style={{
            background: "var(--bg-main)",
            color: "var(--text-muted)",
          }}
          aria-label="Change language"
        >
          <Languages size={18} />
        </button>

        {/* Theme */}
        <button
          type="button"
          onClick={toggleDarkMode}
          className="
            w-10
            h-10
            rounded-xl
            flex
            items-center
            justify-center
            transition-all
            hover:bg-slate-500/10
            hover:scale-[1.03]
          "
          style={{
            background: "var(--bg-main)",
            color: "var(--text-muted)",
          }}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button
            type="button"
            onClick={() => setShowNotifications((previous) => !previous)}
            className="
              relative
              w-10
              h-10
              rounded-xl
              flex
              items-center
              justify-center
              transition-all
              hover:bg-slate-500/10
              hover:scale-[1.03]
            "
            style={{
              background: "var(--bg-main)",
              color: "var(--text-muted)",
            }}
            aria-label="Notifications"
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
                  ring-2
                  ring-[var(--bg-card)]
                "
              >
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 8,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 8,
                  scale: 0.98,
                }}
                transition={{ duration: 0.18 }}
                className={`
                  absolute
                  top-14
                  z-[9999]
                  w-[380px]
                  max-w-[calc(100vw-2rem)]
                  rounded-3xl
                  overflow-hidden
                  shadow-2xl
                  ${lang === "ar" ? "left-0" : "right-0"}
                `}
                style={{
                  background: "var(--bg-card)",
                  border:
                    "1px solid color-mix(in srgb, var(--border) 45%, transparent)",
                }}
              >
                {/* Header */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3
                        className="font-bold text-base"
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {t.navbar.notifications.title}
                      </h3>

                      <p
                        className="text-xs mt-1"
                        style={{
                          color: "var(--text-muted)",
                        }}
                      >
                        {unreadCount === 0
                          ? t.navbar.notifications.allCaughtUp
                          : `${unreadCount} ${t.navbar.notifications.unreadCountLabel}`}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={unreadCount === 0}
                      onClick={markAllNotificationsAsRead}
                      className="
                        px-3
                        py-1.5
                        rounded-xl
                        text-xs
                        font-semibold
                        transition
                        disabled:cursor-not-allowed
                      "
                      style={{
                        background:
                          unreadCount === 0
                            ? "var(--bg-main)"
                            : "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                        color:
                          unreadCount === 0
                            ? "var(--text-muted)"
                            : "var(--primary-color)",
                      }}
                    >
                      {t.navbar.notifications.markAllRead}
                    </button>
                  </div>
                </div>

                {/* Notifications */}
                <div className="max-h-[320px] overflow-y-auto px-2 pb-2">
                  {notifications.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-10 px-4">
                      <div
                        className="
                          w-12
                          h-12
                          rounded-2xl
                          flex
                          items-center
                          justify-center
                          mb-3
                        "
                        style={{
                          background: "var(--bg-main)",
                          color: "var(--text-muted)",
                        }}
                      >
                        <BellRing size={22} />
                      </div>

                      <h3
                        className="font-semibold"
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {t.navbar.notifications.noNotifications}
                      </h3>

                      <p
                        className="text-xs mt-1 text-center"
                        style={{
                          color: "var(--text-muted)",
                        }}
                      >
                        {t.navbar.notifications.allCaughtUpDescription}
                      </p>
                    </div>
                  )}

                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => markNotificationAsRead(item.id)}
                      className="
                        mx-1
                        my-1.5
                        p-4
                        rounded-2xl
                        transition-all
                        cursor-pointer
                        hover:bg-slate-500/5
                      "
                      style={{
                        background: item.read
                          ? "transparent"
                          : "color-mix(in srgb, var(--primary-color) 5%, transparent)",
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="
                            p-2
                            rounded-xl
                            shrink-0
                          "
                          style={{
                            background:
                              "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                            color: "var(--primary-color)",
                          }}
                        >
                          <BellRing size={14} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium"
                            style={{
                              color: "var(--text-main)",
                            }}
                          >
                            {item.title}
                          </p>

                          <p
                            className="text-xs mt-1"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            {item.message}
                          </p>

                          <p
                            className="text-[11px] mt-2"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            {formatTime(item.createdAt)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(item.id);
                          }}
                          className="
                            w-7
                            h-7
                            rounded-lg
                            flex
                            items-center
                            justify-center
                            text-slate-400
                            hover:text-red-500
                            hover:bg-red-500/10
                            transition
                          "
                          aria-label="Delete notification"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-4">
                  <button
                    type="button"
                    disabled={notifications.length === 0}
                    onClick={clearAllNotifications}
                    className="
                      w-full
                      h-11
                      rounded-xl
                      font-semibold
                      text-sm
                      transition-all
                      disabled:cursor-not-allowed
                    "
                    style={{
                      background:
                        notifications.length === 0
                          ? "var(--bg-main)"
                          : "rgb(239 68 68 / 0.1)",
                      color:
                        notifications.length === 0
                          ? "var(--text-muted)"
                          : "rgb(239 68 68)",
                    }}
                  >
                    {t.navbar.notifications.clearAll}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Menu */}
        <div
          className="relative ms-1 ps-2 sm:ms-2 sm:ps-3"
          style={{
            borderInlineStart:
              "1px solid color-mix(in srgb, var(--border) 45%, transparent)",
          }}
          ref={userMenuRef}
        >
          <button
            type="button"
            onClick={() => setShowUserMenu((previous) => !previous)}
            className="
              flex
              items-center
              gap-2.5
              hover:bg-slate-500/5
              px-2
              py-1.5
              rounded-2xl
              transition-all
            "
          >
            <div className="hidden sm:block text-end">
              <p
                className="text-sm font-bold"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {user?.name || t.navbar.userMenu.guest}
              </p>

              <p
                className="text-[10px]"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {lang === "ar" ? "العميل" : "Customer"}
              </p>
            </div>

            <Avatar
              src={user?.avatar}
              name={user?.name}
              size={64}
              className="w-9 h-9 rounded-full object-cover"
            />

            <ChevronDown
              size={16}
              className={`
                hidden
                sm:block
                text-slate-500
                transition-transform
                ${showUserMenu ? "rotate-180" : ""}
              `}
            />
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 8,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 8,
                  scale: 0.98,
                }}
                transition={{ duration: 0.18 }}
                className={`
                  absolute
                  top-14
                  w-64
                  rounded-3xl
                  overflow-hidden
                  shadow-2xl
                  ${lang === "ar" ? "left-0" : "right-0"}
                `}
                style={{
                  background: "var(--bg-card)",
                  border:
                    "1px solid color-mix(in srgb, var(--border) 45%, transparent)",
                }}
              >
                {/* User Info */}
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <Avatar
                      src={user?.avatar}
                      name={user?.name}
                      size={64}
                      className="w-12 h-12 rounded-full object-cover"
                    />

                    <div className="min-w-0">
                      <p
                        className="font-bold text-sm truncate"
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {user?.name || t.navbar.userMenu.guestUser}
                      </p>

                      <p
                        className="text-xs truncate"
                        style={{
                          color: "var(--text-muted)",
                        }}
                      >
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Menu */}
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/");
                      setShowUserMenu(false);
                    }}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-500/5
                      transition-all
                      text-sm
                    "
                    style={{
                      color: "var(--text-main)",
                    }}
                  >
                    <Home size={16} />
                    {t.navbar.userMenu.landing}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/portal/account");
                      setShowUserMenu(false);
                    }}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      hover:bg-slate-500/5
                      transition-all
                      text-sm
                    "
                    style={{
                      color: "var(--text-main)",
                    }}
                  >
                    <User size={16} />
                    {t.navbar.userMenu.profile}
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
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
                    <LogOut size={16} />
                    {t.navbar.userMenu.logout}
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

export default CustomerNavbar;
