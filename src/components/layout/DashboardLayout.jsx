
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Info, ArrowLeftRight } from "lucide-react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const { user, isGuest, loginAsGuest } = useAuth();
  const { lang } = useTheme();

  const navigate = useNavigate();

  const currentLang = lang === "ar" ? "ar" : "en";
  const isCustomer = user?.accountType === "customer";

  const handleSwitchDemo = () => {
    const nextRole = isCustomer ? "admin" : "customer";

    loginAsGuest(nextRole);

    navigate(nextRole === "admin" ? "/dashboard" : "/portal");
  };

  return (
    <div
      className="
        relative
        flex
        h-screen
        w-full
        min-w-0
        overflow-hidden
        transition-colors
        duration-300
        bg-[var(--bg-main)]
      "
    >
      {/* Desktop Sidebar */}
      <div
        className="
          hidden
          lg:block
          w-64
          shrink-0
          h-full
          border-r
          border-white/10
          bg-white
          dark:bg-[#0f1117]
        "
      >
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="
              relative
              w-64
              max-w-xs
              h-full
              flex
              flex-col
              z-50
              shadow-2xl
              border-r
              border-white/10
              bg-white
              dark:bg-[#0f1117]
            "
          >
            <Sidebar closeMenu={() => setIsOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div
        className="
          flex-1
          flex
          flex-col
          min-w-0
          min-h-0
          w-full
          h-full
          overflow-hidden
        "
      >
        {/* Guest Demo Notice */}
        {isGuest && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              relative
              z-40
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-indigo-500/20
              bg-indigo-50
              px-4
              py-3
              dark:bg-indigo-500/10
              dark:border-indigo-400/20
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-indigo-500/10
                  text-indigo-600
                  dark:text-indigo-300
                "
              >
                <Info size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
                  {currentLang === "ar"
                    ? "أنت تستخدم النسخة التجريبية"
                    : "You are using the Guest Demo"}
                </p>

                <p className="text-xs text-indigo-700/80 dark:text-indigo-300/70">
                  {currentLang === "ar"
                    ? `البيانات المعروضة وهمية — الوضع الحالي: ${
                        isCustomer ? "العميل" : "الأدمن"
                      }`
                    : `Sample data is being used — Current view: ${
                        isCustomer ? "Customer" : "Admin"
                      }`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSwitchDemo}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-indigo-500/20
                bg-white
                px-4
                py-2
                text-sm
                font-semibold
                text-indigo-700
                transition-all
                hover:bg-indigo-100
                dark:bg-[#151b2b]
                dark:text-indigo-300
                dark:hover:bg-indigo-500/15
                cursor-pointer
              "
            >
              <ArrowLeftRight size={16} />

              {currentLang === "ar"
                ? isCustomer
                  ? "التبديل إلى الأدمن"
                  : "التبديل إلى العميل"
                : isCustomer
                  ? "Switch to Admin"
                  : "Switch to Customer"}
            </button>
          </motion.div>
        )}

        {/* Navbar */}
        <Navbar setIsOpen={setIsOpen} />

        {/* Dynamic Content */}
        <main
          className="
            flex-1
            min-h-0
            min-w-0
            overflow-y-auto
            overflow-x-hidden
            w-full
            max-w-none
            mx-auto
            p-4
            sm:p-6
            lg:p-8
            hide-scrollbar
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;