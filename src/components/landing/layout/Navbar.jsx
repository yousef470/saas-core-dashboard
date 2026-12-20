import { useState } from "react";

import { Menu, X, Languages, Sun, Moon } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import useAuth from "../../../hooks/useAuth";
import useNavbar from "../../../hooks/useNavbar";
import useTheme from "../../../hooks/useTheme";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();
  const { navbar } = useNavbar();

  const { lang, toggleLanguage, toggleDarkMode, darkMode, t } = useTheme();

  if (!navbar?.enabled) {
    return null;
  }

  const language = lang === "ar" ? "ar" : "en";

  const handleLogout = () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    logout();

    navigate("/login", {
      replace: true,
    });

    setOpen(false);
  };

  const visibleLinks =
    navbar.links?.filter((link) => link.enabled) || [];

  // Default English labels for built-in translation keys.
  const defaultLinkLabels = {
    features: "Features",
    pricing: "Pricing",
    faq: "FAQ",
    liveDemo: "Live Demo",
    buyNow: "Buy Now",
    showcase: "Showcase",
  };

  const getLinkLabel = (link) => {
    const key = link.translationKey || link.id;
    const defaultLabel = defaultLinkLabels[key];

    // If the label was customized, show the custom value.
    if (
      link.label &&
      defaultLabel &&
      link.label.trim() !== defaultLabel
    ) {
      return link.label;
    }

    // Otherwise, use the translation for the selected language.
    const translated = t?.landing?.navbar?.[key];

    return translated || link.label || "";
  };

  const loginText =
    t?.landing?.navbar?.login || navbar.loginText;

  const registerText =
    t?.landing?.navbar?.register || navbar.registerText;

  const dashboardText =
    t?.landing?.navbar?.dashboard || navbar.dashboardText;

  const logoutText =
    t?.landing?.navbar?.logout || navbar.logoutText;

  const companyText =
    t?.landing?.navbar?.company || navbar.company;

  const dashboardPath =
    user?.accountType === "customer" ? "/portal" : "/dashboard";

  return (
    <header
      dir={language === "ar" ? "rtl" : "ltr"}
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        border-b
        border-slate-200
        bg-white/80
        text-slate-900
        backdrop-blur-xl
        transition-colors
        dark:border-white/5
        dark:bg-[#060a13]/70
        dark:text-white
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-7xl
          items-center
          justify-between
          gap-3
          px-4
          sm:h-20
          sm:px-6
        "
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-lg
              bg-gradient-to-r
              from-indigo-600
              to-violet-600
              text-lg
              font-black
              text-white
              sm:h-11
              sm:w-11
              sm:rounded-xl
              sm:text-xl
            "
          >
            {navbar.logoText}
          </div>

          <div className="min-w-0">
            <h1
              className="
                truncate
                text-base
                font-bold
                text-slate-900
                sm:text-xl
                dark:text-white
              "
            >
              {navbar.brandName}
            </h1>

            <p
              className="
                truncate
                text-[10px]
                text-slate-500
                sm:text-xs
                dark:text-slate-400
              "
            >
              {companyText}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="
            hidden
            items-center
            gap-5
            text-sm
            font-medium
            text-slate-600
            lg:flex
            xl:gap-8
            dark:text-slate-300
          "
        >
          {visibleLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="
                whitespace-nowrap
                transition
                hover:text-indigo-600
                dark:hover:text-indigo-400
              "
            >
              {getLinkLabel(link)}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 xl:gap-3 lg:flex">
          {/* System Controls */}
          <div
            className="
              flex
              items-center
              gap-1
              rounded-xl
              border
              border-slate-200/60
              bg-slate-100
              p-1
              dark:border-white/10
              dark:bg-white/5
            "
          >
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="
                rounded-lg
                p-2.5
                text-slate-600
                shadow-sm
                transition
                hover:bg-white
                hover:text-slate-900
                dark:text-slate-300
                dark:hover:bg-white/10
                dark:hover:text-white
              "
              title={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="
                flex
                items-center
                gap-1.5
                rounded-lg
                px-3
                py-2
                text-xs
                font-semibold
                text-slate-600
                shadow-sm
                transition
                hover:bg-white
                hover:text-slate-900
                dark:text-slate-300
                dark:hover:bg-white/10
                dark:hover:text-white
              "
              title={
                lang === "ar"
                  ? "Switch to English"
                  : "التبديل إلى العربية"
              }
            >
              <Languages size={16} />
              <span>{lang === "ar" ? "EN" : "AR"}</span>
            </button>
          </div>

          {/* Divider */}
          <div
            className="
              mx-1
              my-auto
              h-6
              w-px
              bg-slate-200
              dark:bg-white/10
            "
          />

          {/* Authentication / CTA */}
          {isLoggingOut ? (
            <div
              className="
                whitespace-nowrap
                rounded-xl
                border
                border-slate-200
                px-4
                py-2.5
                text-sm
                font-medium
                text-slate-400
                animate-pulse
                dark:border-white/10
                dark:text-slate-500
              "
            >
              {lang === "ar"
                ? "جارٍ تسجيل الخروج..."
                : "Logging out..."}
            </div>
          ) : !isAuthenticated ? (
            <>
              {navbar.showLogin && (
                <Link
                  to="/login"
                  className="
                    whitespace-nowrap
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-slate-700
                    transition
                    hover:border-indigo-500
                    hover:text-indigo-600
                    dark:border-white/10
                    dark:text-slate-200
                    dark:hover:text-white
                  "
                >
                  {loginText}
                </Link>
              )}

              {navbar.showRegister && (
                <Link
                  to="/register"
                  className="
                    whitespace-nowrap
                    rounded-xl
                    bg-indigo-600
                    px-5
                    py-2.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                    shadow-indigo-600/20
                    transition
                    hover:bg-indigo-500
                  "
                >
                  {registerText}
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                to={dashboardPath}
                className="
                  whitespace-nowrap
                  rounded-xl
                  bg-indigo-600
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-md
                  shadow-indigo-600/20
                  transition
                  hover:bg-indigo-500
                "
              >
                {dashboardText}
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="
                  whitespace-nowrap
                  rounded-xl
                  border
                  border-red-500/20
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-red-500
                  transition
                  hover:bg-red-500/10
                "
              >
                {logoutText}
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="
            shrink-0
            rounded-xl
            p-2
            text-slate-700
            transition
            hover:bg-slate-100
            lg:hidden
            dark:text-slate-200
            dark:hover:bg-white/5
          "
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            max-h-[calc(100dvh-4rem)]
            overflow-y-auto
            border-t
            border-slate-200
            bg-white
            text-slate-900
            lg:hidden
            dark:border-white/5
            dark:bg-[#060a13]
            dark:text-white
          "
        >
          <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-6">
            {/* Navigation Links */}
            <nav
              className="
                flex
                flex-col
                gap-3
                border-b
                border-slate-100
                pb-4
                dark:border-white/5
              "
            >
              {visibleLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    break-words
                    py-1
                    text-sm
                    font-medium
                    text-slate-600
                    transition
                    hover:text-indigo-600
                    dark:text-slate-300
                    dark:hover:text-indigo-400
                  "
                >
                  {getLinkLabel(link)}
                </a>
              ))}
            </nav>

            {/* System Settings */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  toggleDarkMode();
                  setOpen(false);
                }}
                className="
                  flex
                  min-w-0
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  px-2
                  py-3
                  text-xs
                  font-medium
                  transition
                  hover:border-indigo-500
                  sm:px-3
                  dark:border-white/10
                "
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}

                <span>
                  {darkMode ? "Light Mode" : "Dark Mode"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setOpen(false);
                }}
                className="
                  flex
                  min-w-0
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  px-2
                  py-3
                  text-xs
                  font-medium
                  text-slate-700
                  transition
                  hover:border-indigo-500
                  sm:px-3
                  dark:border-white/10
                  dark:text-slate-200
                "
              >
                <Languages size={16} />

                <span>
                  {lang === "ar" ? "English" : "العربية"}
                </span>
              </button>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col gap-2.5 pt-1">
              {isLoggingOut ? (
                <div
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    py-3
                    text-center
                    text-sm
                    font-medium
                    text-slate-400
                    animate-pulse
                    dark:border-white/10
                    dark:text-slate-500
                  "
                >
                  {lang === "ar"
                    ? "جارٍ تسجيل الخروج..."
                    : "Logging out..."}
                </div>
              ) : !isAuthenticated ? (
                <>
                  {navbar.showRegister && (
                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="
                        w-full
                        rounded-xl
                        bg-indigo-600
                        py-3
                        text-center
                        text-sm
                        font-semibold
                        text-white
                        shadow-md
                        shadow-indigo-600/20
                      "
                    >
                      {registerText}
                    </Link>
                  )}

                  {navbar.showLogin && (
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        py-3
                        text-center
                        text-sm
                        font-medium
                        text-slate-700
                        dark:border-white/10
                        dark:text-slate-200
                      "
                    >
                      {loginText}
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={() => setOpen(false)}
                    className="
                      w-full
                      rounded-xl
                      bg-indigo-600
                      py-3
                      text-center
                      text-sm
                      font-semibold
                      text-white
                      shadow-md
                      shadow-indigo-600/20
                    "
                  >
                    {dashboardText}
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-red-500/30
                      py-3
                      text-sm
                      font-medium
                      text-red-500
                      dark:text-red-400
                    "
                  >
                    {logoutText}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}