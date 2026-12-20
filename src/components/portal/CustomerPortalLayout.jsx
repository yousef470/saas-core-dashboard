import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Outlet, useNavigate } from "react-router-dom";
import { Info, ArrowLeftRight } from "lucide-react";

import CustomerSidebar from "./CustomerSidebar";
import CustomerNavbar from "./CustomerNavbar";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

export default function CustomerPortalLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const { user, isGuest, loginAsGuest } = useAuth();
  const { lang } = useTheme();

  const navigate = useNavigate();

  const currentLang = lang === "ar" ? "ar" : "en";

  const isCustomerGuest =
    isGuest && user?.accountType === "customer";

  /*
   * Prevent background scrolling while the
   * mobile sidebar is open.
   */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Switch to Admin Guest Demo
  const handleSwitchDemo = () => {
    loginAsGuest("admin");
    navigate("/dashboard");
  };

  return (
    <div
      className="
        relative
        flex
        h-dvh
        min-h-0
        w-full
        flex-col
        overflow-hidden
      "
      style={{
        background: "var(--bg-main)",
        color: "var(--text-main)",
      }}
    >
      {/* Guest Demo Notice - Full Width */}
      {isCustomerGuest && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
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
            px-3
            py-3
            dark:bg-indigo-500/10
            dark:border-indigo-400/20
            sm:px-5
            lg:px-6
          "
        >
          <div
            className="
              flex
              w-full
              flex-col
              gap-3
              sm:flex-row
              sm:items-center
              sm:justify-between
              sm:gap-4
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
                <Info size={19} />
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
                    ? "البيانات المعروضة وهمية — أنت الآن في بورتال العميل"
                    : "Sample data is being used — You are viewing the Customer Portal"}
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
                hover:bg-indigo-100
                active:scale-[0.98]
                dark:bg-[#151b2b]
                dark:text-indigo-300
                dark:hover:bg-indigo-500/15
                cursor-pointer
                sm:w-auto
                sm:px-4
                sm:py-2
                sm:text-sm
              "
            >
              <ArrowLeftRight
                size={16}
                className="shrink-0"
              />

              {currentLang === "ar"
                ? "التبديل إلى الأدمن"
                : "Switch to Admin"}
            </button>
          </div>
        </motion.div>
      )}

      {/* Portal Layout */}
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
        <aside
          className="
            hidden
            h-full
            w-72
            shrink-0
            lg:block
          "
        >
          <CustomerSidebar />
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.button
                type="button"
                aria-label="Close navigation menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsOpen(false)}
                className="
                  absolute
                  inset-0
                  z-40
                  cursor-default
                  bg-black/50
                  backdrop-blur-sm
                  lg:hidden
                "
              />

              {/* Sidebar Drawer */}
              <motion.aside
                initial={{
                  x:
                    document.documentElement.dir === "rtl"
                      ? "100%"
                      : "-100%",
                }}
                animate={{ x: 0 }}
                exit={{
                  x:
                    document.documentElement.dir === "rtl"
                      ? "100%"
                      : "-100%",
                }}
                transition={{
                  type: "tween",
                  duration: 0.25,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  inset-y-0
                  start-0
                  z-50
                  h-full
                  w-[min(18rem,85vw)]
                  overflow-hidden
                  shadow-2xl
                  lg:hidden
                "
                style={{
                  background: "var(--bg-sidebar)",
                  color: "var(--text-main)",
                  borderInlineEnd: "1px solid var(--border)",
                }}
              >
                <CustomerSidebar
                  closeMenu={() => setIsOpen(false)}
                />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Portal Content */}
        <div
          className="
            flex
            min-h-0
            min-w-0
            flex-1
            flex-col
            overflow-hidden
          "
        >
          {/* Navbar */}
          <CustomerNavbar
            setIsOpen={() => setIsOpen((prev) => !prev)}
          />

          {/* Main Content */}
          <main
            className="
              min-h-0
              min-w-0
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-4
              py-5
              sm:px-6
              lg:px-8
            "
          >
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}