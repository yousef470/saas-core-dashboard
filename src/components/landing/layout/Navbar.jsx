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

  /*
   * ---------------------------------------------------------
   * LOGOUT
   * ---------------------------------------------------------
   *
   * Prevent the navbar from briefly switching to
   * Login / Register while logout state is updating.
   */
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

  const visibleLinks = navbar.links?.filter((link) => link.enabled) || [];

  const getLinkLabel = (link) => {
    const key = link.translationKey || link.id;

    const translated = t?.landing?.navbar?.[key];

    return translated || link.label;
  };

  const loginText = t?.landing?.navbar?.login || navbar.loginText;

  const registerText = t?.landing?.navbar?.register || navbar.registerText;

  const dashboardText = t?.landing?.navbar?.dashboard || navbar.dashboardText;

  const logoutText = t?.landing?.navbar?.logout || navbar.logoutText;

  const companyText = t?.landing?.navbar?.company || navbar.company;

  const dashboardPath =
    user?.accountType === "customer" ? "/portal" : "/dashboard";

  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        backdrop-blur-xl
        bg-white/80
        dark:bg-[#060a13]/70
        border-b
        border-slate-200
        dark:border-white/5
        text-slate-900
        dark:text-white
        transition-colors
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          h-20
          px-6
          flex
          items-center
          justify-between
        "
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div
            className="
              w-11
              h-11
              rounded-xl
              bg-gradient-to-r
              from-indigo-600
              to-violet-600
              flex
              items-center
              justify-center
              font-black
              text-xl
              text-white
            "
          >
            {navbar.logoText}
          </div>

          <div>
            <h1
              className="
                font-bold
                text-xl
                text-slate-900
                dark:text-white
              "
            >
              {navbar.brandName}
            </h1>

            <p
              className="
                text-xs
                text-slate-500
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
            lg:flex
            items-center
            gap-8
            text-sm
            font-medium
            text-slate-600
            dark:text-slate-300
          "
        >
          {visibleLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="
                hover:text-indigo-600
                dark:hover:text-indigo-400
                transition
              "
            >
              {getLinkLabel(link)}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* System Controls */}
          <div
            className="
              flex
              items-center
              gap-1.5
              p-1
              bg-slate-100
              dark:bg-white/5
              rounded-xl
              border
              border-slate-200/60
              dark:border-white/10
            "
          >
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="
                p-2.5
                rounded-lg
                text-slate-600
                dark:text-slate-300
                hover:text-slate-900
                dark:hover:text-white
                hover:bg-white
                dark:hover:bg-white/10
                transition
                shadow-sm
              "
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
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
                px-3
                py-2
                rounded-lg
                text-xs
                font-semibold
                text-slate-600
                dark:text-slate-300
                hover:text-slate-900
                dark:hover:text-white
                hover:bg-white
                dark:hover:bg-white/10
                transition
                shadow-sm
              "
              title={
                lang === "ar" ? "Switch to English" : "التبديل إلى العربية"
              }
            >
              <Languages size={16} />

              <span>{lang === "ar" ? "EN" : "AR"}</span>
            </button>
          </div>

          {/* Divider */}
          <div
            className="
              h-6
              w-[1px]
              bg-slate-200
              dark:bg-white/10
              my-auto
              mx-1
            "
          />

          {/* Authentication / CTA */}
          {isLoggingOut ? (
            <div
              className="
                px-4
                py-2.5
                rounded-xl
                border
                border-slate-200
                dark:border-white/10
                text-slate-400
                dark:text-slate-500
                text-sm
                font-medium
                animate-pulse
              "
            >
              {lang === "ar" ? "جارٍ تسجيل الخروج..." : "Logging out..."}
            </div>
          ) : !isAuthenticated ? (
            <>
              {navbar.showLogin && (
                <Link
                  to="/login"
                  className="
                    px-4
                    py-2.5
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-white/10
                    text-slate-700
                    dark:text-slate-200
                    hover:border-indigo-500
                    hover:text-indigo-600
                    dark:hover:text-white
                    transition
                    text-sm
                    font-medium
                  "
                >
                  {loginText}
                </Link>
              )}

              {navbar.showRegister && (
                <Link
                  to="/register"
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    bg-indigo-600
                    hover:bg-indigo-500
                    text-white
                    transition
                    font-semibold
                    text-sm
                    shadow-md
                    shadow-indigo-600/20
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
                  px-5
                  py-2.5
                  rounded-xl
                  bg-indigo-600
                  hover:bg-indigo-500
                  text-white
                  transition
                  font-semibold
                  text-sm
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
                  px-4
                  py-2.5
                  rounded-xl
                  border
                  border-red-500/20
                  text-red-500
                  hover:bg-red-500/10
                  transition
                  text-sm
                  font-medium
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
          className="
            lg:hidden
            p-2
            rounded-xl
            text-slate-700
            dark:text-slate-200
            hover:bg-slate-100
            dark:hover:bg-white/5
            transition
          "
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            lg:hidden
            border-t
            border-slate-200
            dark:border-white/5
            bg-white
            dark:bg-[#060a13]
            text-slate-900
            dark:text-white
          "
        >
          <div className="flex flex-col p-6 gap-4">
            {/* Navigation Links */}
            <nav
              className="
                flex
                flex-col
                gap-3
                pb-4
                border-b
                border-slate-100
                dark:border-white/5
              "
            >
              {visibleLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    text-slate-600
                    dark:text-slate-300
                    hover:text-indigo-600
                    dark:hover:text-indigo-400
                    transition
                    font-medium
                    py-1
                  "
                >
                  {getLinkLabel(link)}
                </a>
              ))}
            </nav>

            {/* System Settings */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  toggleDarkMode();
                  setOpen(false);
                }}
                className="
                  py-2.5
                  px-3
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-white/10
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-xs
                  font-medium
                  hover:border-indigo-500
                  transition
                "
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}

                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setOpen(false);
                }}
                className="
                  py-2.5
                  px-3
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-white/10
                  text-slate-700
                  dark:text-slate-200
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-xs
                  font-medium
                  hover:border-indigo-500
                  transition
                "
              >
                <Languages size={16} />

                <span>{lang === "ar" ? "English" : "العربية"}</span>
              </button>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              {isLoggingOut ? (
                <div
                  className="
                    w-full
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-white/10
                    text-slate-400
                    dark:text-slate-500
                    text-center
                    text-sm
                    font-medium
                    animate-pulse
                  "
                >
                  {lang === "ar" ? "جارٍ تسجيل الخروج..." : "Logging out..."}
                </div>
              ) : !isAuthenticated ? (
                <>
                  {navbar.showRegister && (
                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="
                        w-full
                        py-3
                        rounded-xl
                        bg-indigo-600
                        text-white
                        text-center
                        font-semibold
                        text-sm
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
                        py-3
                        rounded-xl
                        border
                        border-slate-200
                        dark:border-white/10
                        text-slate-700
                        dark:text-slate-200
                        text-center
                        text-sm
                        font-medium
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
                      py-3
                      rounded-xl
                      bg-indigo-600
                      text-white
                      text-center
                      font-semibold
                      text-sm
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
                      py-3
                      rounded-xl
                      border
                      border-red-500/30
                      text-red-500
                      dark:text-red-400
                      text-sm
                      font-medium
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
