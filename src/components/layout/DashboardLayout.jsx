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

    navigate(
      nextRole === "admin" ? "/dashboard" : "/portal",
    );
  };

  return (
    <div
      className="
        relative
        flex
        flex-col
        h-screen
        w-full
        min-w-0
        overflow-hidden
        transition-colors
        duration-300
        bg-[var(--bg-main)]
      "
    >
      {/* Guest Demo Notice - Full Width */}
      {isGuest && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="
            relative
            z-[60]
            w-full
            shrink-0
            border-b
            border-indigo-500/20
            bg-indigo-50
            dark:bg-indigo-500/10
            dark:border-indigo-400/20
          "
        >
          <div
            className="
              flex
              w-full
              flex-col
              gap-3
              px-3
              py-3
              sm:flex-row
              sm:items-center
              sm:justify-between
              sm:gap-4
              sm:px-5
              lg:px-6
            "
          >
            {/* Notice Information */}
            <div
              className="
                flex
                min-w-0
                items-start
                gap-2.5
                sm:items-center
                sm:gap-3
              "
            >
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
                <Info size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="
                    break-words
                    text-xs
                    font-bold
                    leading-5
                    text-indigo-900
                    dark:text-indigo-200
                    sm:text-sm
                  "
                >
                  {currentLang === "ar"
                    ? "أنت تستخدم النسخة التجريبية"
                    : "You are using the Guest Demo"}
                </p>

                <p
                  className="
                    mt-0.5
                    break-words
                    text-[10px]
                    leading-5
                    text-indigo-700/80
                    dark:text-indigo-300/70
                    sm:text-xs
                  "
                >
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

            {/* Switch Demo Button */}
            <button
              type="button"
              onClick={handleSwitchDemo}
              className="
                inline-flex
                w-full
                shrink-0
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-indigo-500/20
                bg-white
                px-3
                py-2.5
                text-xs
                font-semibold
                text-indigo-700
                transition-all
                hover:border-indigo-500/40
                hover:bg-indigo-100
                active:scale-[0.98]
                dark:bg-[#151b2b]
                dark:text-indigo-300
                dark:hover:bg-indigo-500/15
                sm:w-auto
                sm:px-4
                sm:py-2
                sm:text-sm
                cursor-pointer
              "
            >
              <ArrowLeftRight
                size={15}
                className="shrink-0"
              />

              <span>
                {currentLang === "ar"
                  ? isCustomer
                    ? "التبديل إلى الأدمن"
                    : "التبديل إلى العميل"
                  : isCustomer
                    ? "Switch to Admin"
                    : "Switch to Customer"}
              </span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Dashboard Layout */}
      <div
        className="
          relative
          flex
          flex-1
          min-h-0
          min-w-0
          w-full
          overflow-hidden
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
          <div
            className="
              absolute
              inset-0
              z-50
              flex
              lg:hidden
            "
          >
            {/* Overlay */}
            <div
              className="
                absolute
                inset-0
                bg-slate-900/40
              "
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar Panel */}
            <div
              className="
                relative
                z-10
                w-64
                max-w-[85vw]
                h-full
                min-h-0
                flex
                flex-col
                shrink-0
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
    </div>
  );
}

export default DashboardLayout;