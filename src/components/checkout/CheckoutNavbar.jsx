import { useState } from "react";
import { Menu, X, Languages, Sun, Moon, ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useNavbar from "../../hooks/useNavbar";
import useTheme from "../../hooks/useTheme";

export default function CheckoutNavbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const authState = useAuth() || {};
  const { isAuthenticated = false, logout = () => {} } = authState;

  const navbarState = useNavbar() || {};
  const navbar = navbarState.navbar || {};

  const themeState = useTheme() || {};
  const {
    lang = "ar",
    toggleLanguage,
    setLang,
    toggleDarkMode,
    toggleTheme,
    darkMode = false,
    theme,
    t,
  } = themeState;

  // Safe Functions for Theme & Language
  const handleToggleTheme = () => {
    if (typeof toggleDarkMode === "function") toggleDarkMode();
    else if (typeof toggleTheme === "function") toggleTheme();
  };

  const handleToggleLanguage = () => {
    if (typeof toggleLanguage === "function") toggleLanguage();
    else if (typeof setLang === "function") setLang(lang === "ar" ? "en" : "ar");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
    setOpen(false);
  };

  const isDark = darkMode || theme === "dark";
  const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#060a13]/80 text-slate-900 dark:text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Back Button & Brand */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <BackIcon size={16} />
            <span className="hidden sm:inline">
              {t?.landing?.checkout?.back || (lang === "ar" ? "رجوع" : "Back")}
            </span>
          </button>

          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 font-black text-lg text-white shadow-md shadow-indigo-500/20">
              {navbar?.logoText || "M"}
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-slate-900 dark:text-white">
                {navbar?.brandName || "MyBrand"}
              </h1>
            </div>
          </Link>
        </div>

        {/* Right Side: System Actions (Desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Controls Wrapper */}
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/5">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={handleToggleTheme}
              className="rounded-lg p-2 text-slate-600 transition hover:bg-white hover:text-slate-900 shadow-sm dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              title="تغيير المظهر"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={handleToggleLanguage}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900 shadow-sm dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              title="تغيير اللغة"
            >
              <Languages size={16} />
              <span>{lang === "ar" ? "EN" : "العربية"}</span>
            </button>
          </div>

          <div className="mx-1 h-6 w-[1px] bg-slate-200 dark:bg-white/10" />

          {/* User Status */}
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-white"
            >
              {t?.landing?.navbar?.login || "تسجيل الدخول"}
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-red-500/20 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-500/10 transition"
            >
              {t?.landing?.navbar?.logout || "خروج"}
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5 lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-white p-6 text-slate-900 dark:border-white/5 dark:bg-[#060a13] dark:text-white lg:hidden">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  handleToggleTheme();
                  setOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-medium dark:border-white/10"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
                <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleToggleLanguage();
                  setOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-medium dark:border-white/10"
              >
                <Languages size={16} />
                <span>{lang === "ar" ? "English" : "العربية"}</span>
              </button>
            </div>

            {!isAuthenticated ? (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-center text-xs font-semibold text-white"
              >
                {t?.landing?.navbar?.login || "تسجيل الدخول"}
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-xl border border-red-500/30 py-2.5 text-center text-xs font-medium text-red-500"
              >
                {t?.landing?.navbar?.logout || "تسجيل الخروج"}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}