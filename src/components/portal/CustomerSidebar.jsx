import { Link, useLocation } from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import useNavbar from "../../hooks/useNavbar";

import {
  LayoutDashboard,
  UserCircle,
  ShoppingBag,
  CreditCard,
  Bell,
  Package,
  LifeBuoy,
  ChevronRight,
  X,
  BriefcaseBusiness,
} from "lucide-react";

import { motion } from "framer-motion";

function CustomerSidebar({ closeMenu }) {
  const { lang, t } = useTheme();
  const { user } = useAuth();
  const { navbar } = useNavbar();
  const location = useLocation();

  /*
   * ---------------------------------------------------------
   * BRANDING
   * ---------------------------------------------------------
   */

  const brandName = String(navbar?.brandName || "").trim() || "SaaS-Core";

  const logoText =
    String(navbar?.logoText || "").trim() ||
    brandName.charAt(0).toUpperCase() ||
    "S";

  const brandSubtitle =
    String(navbar?.company || "").trim() ||
    (lang === "ar" ? "بوابة العميل" : "Customer Portal");

  const menuItems = [
    {
      section: lang === "ar" ? "الرئيسية" : "MAIN",
      items: [
        {
          path: "/portal",
          name: lang === "ar" ? "لوحة العميل" : "Dashboard",
          icon: <LayoutDashboard size={19} />,
        },
      ],
    },

    {
      section: lang === "ar" ? "حسابي" : "MY ACCOUNT",
      items: [
        {
          path: "/portal/account",
          name: lang === "ar" ? "حسابي" : "My Account",
          icon: <UserCircle size={19} />,
        },

        {
          path: "/portal/orders",
          name: lang === "ar" ? "طلباتي" : "My Orders",
          icon: <ShoppingBag size={19} />,
        },

        {
          path: "/portal/products",
          name: lang === "ar" ? "منتجاتي" : "My Products",
          icon: <Package size={19} />,
        },

        {
          path: "/portal/subscription",
          name: lang === "ar" ? "اشتراكي" : "My Subscription",
          icon: <CreditCard size={19} />,
        },

        {
          path: "/portal/billing",
          name: t.billing || (lang === "ar" ? "الفوترة" : "Billing"),
          icon: <CreditCard size={19} />,
        },
      ],
    },

    {
      section: lang === "ar" ? "الخدمات" : "SERVICES",
      items: [
        {
          path: "/portal/services",
          name: lang === "ar" ? "خدماتي ومشاريعي" : "My Services",
          icon: <BriefcaseBusiness size={19} />,
        },
        {
          path: "/portal/notifications",
          name: lang === "ar" ? "الإشعارات" : "Notifications",
          icon: <Bell size={19} />,
        },

        {
          path: "/portal/support",
          name: lang === "ar" ? "الدعم" : "Support",
          icon: <LifeBuoy size={19} />,
        },
      ],
    },
  ];

  return (
    <aside
      className="
    w-full
    h-full
    p-4
    flex
    flex-col
    overflow-hidden
    transition-colors
    duration-200
    bg-white
    dark:bg-slate-900
    border-e
    border-slate-200
    dark:border-slate-700
  "
      style={{
        color: "var(--text-main)",
        opacity: 1,
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between mb-8 px-2 flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          {/* LOGO */}
          <div
            className="
              w-10
              h-10
              shrink-0
              rounded-xl
              bg-indigo-600
              flex
              items-center
              justify-center
              text-white
              shadow-lg
              shadow-indigo-600/30
            "
          >
            <span className="font-bold text-lg">{logoText}</span>
          </div>

          {/* BRAND */}
          <div className="min-w-0">
            <h1
              className="
                font-bold
                text-lg
                leading-none
                truncate
              "
              style={{
                color: "var(--text-main)",
              }}
            >
              {brandName}
            </h1>

            <p
              className="
                text-[10px]
                opacity-60
                uppercase
                tracking-widest
                truncate
                mt-1
              "
            >
              {brandSubtitle}
            </p>
          </div>
        </div>

        {closeMenu && (
          <button
            type="button"
            onClick={closeMenu}
            className="
              lg:hidden
              p-2
              rounded-lg
              text-slate-500
              dark:text-slate-400
              hover:bg-slate-100
              dark:hover:bg-slate-800
              transition-colors
            "
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        className="
          flex-1
          space-y-7
          overflow-y-auto
          overflow-x-hidden
          pe-1
          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {menuItems.map((group) => (
          <div key={group.section}>
            <p
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-slate-400
                dark:text-slate-500
                mb-3
                px-3
              "
            >
              {group.section}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => closeMenu?.()}
                  >
                    <motion.div
                      whileHover={{
                        x: lang === "ar" ? -4 : 4,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      className={`
                        group
                        relative
                        flex
                        items-center
                        justify-between
                        px-4
                        py-3
                        rounded-2xl
                        transition-all
                        overflow-hidden
                        ${
                          isActive
                            ? "text-white"
                            : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }
                      `}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="ActiveCustomerSidebar"
                          className="
                            absolute
                            inset-0
                            bg-gradient-to-r
                            from-indigo-600
                            to-violet-600
                            rounded-2xl
                            shadow-lg
                            shadow-indigo-600/20
                          "
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-3 min-w-0">
                        <div
                          className="
                            transition-transform
                            group-hover:scale-110
                          "
                        >
                          {item.icon}
                        </div>

                        <span className="text-sm font-semibold truncate">
                          {item.name}
                        </span>
                      </div>

                      <ChevronRight
                        size={16}
                        className={`
                          relative
                          z-10
                          shrink-0
                          transition-all
                          ${lang === "ar" ? "rotate-180" : ""}
                          ${
                            isActive
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 translate-x-2 ltr:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                          }
                        `}
                      />
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Customer Info */}
      <div
        className="
          mt-4
          p-3
          rounded-2xl
          shrink-0
          bg-slate-50
          dark:bg-slate-800/80
          border
          border-slate-200
          dark:border-slate-700
        "
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="
              w-9
              h-9
              shrink-0
              rounded-full
              flex
              items-center
              justify-center
              bg-indigo-500/10
              text-indigo-500
              dark:bg-indigo-500/10
              dark:text-indigo-400
            "
          >
            <UserCircle size={19} />
          </div>

          <div className="min-w-0">
            <p
              className="
                text-sm
                font-semibold
                truncate
                text-slate-800
                dark:text-slate-100
              "
            >
              {user?.name || "Customer"}
            </p>

            <p
              className="
                text-xs
                truncate
                text-slate-400
                dark:text-slate-500
              "
            >
              {user?.email || ""}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default CustomerSidebar;
