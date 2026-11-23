import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import useTheme from "../../hooks/useTheme";
import useAuth from "../../hooks/useAuth";
import useNavbar from "../../hooks/useNavbar"; 
import { PermissionContext } from "../../context/permission-context";

import {
  LayoutDashboard,
  Users,
  BarChart3,
  UserCog,
  CreditCard,
  Settings,
  ChevronRight,
  PanelsTopLeft,
  KanbanSquare,
  MessageCircle,
  CalendarDays,
  Boxes,
  ShoppingBag,
  ClipboardList,
} from "lucide-react";

import { motion } from "framer-motion";

function Sidebar({ closeMenu }) {
  const { lang, t } = useTheme();
  const { user } = useAuth();
  const { navbar } = useNavbar(); // استدعاء بيانات الـ Navbar واللوجو
  const { hasPermission } = useContext(PermissionContext);
  const location = useLocation();

  const menuItems = [
    {
      section: lang === "ar" ? "الرئيسية" : "MAIN",
      items: [
        {
          path: "/dashboard",
          name: t.dashboard || "Dashboard",
          icon: <LayoutDashboard size={18} />,
          permissionModule: "dashboard",
        },
        {
          path: "/dashboard/analytics",
          name: t.analytics || "Analytics",
          icon: <BarChart3 size={18} />,
          permissionModule: "analytics",
        },
        {
          path: "/dashboard/crm",
          name: t.crm || "CRM",
          icon: <Users size={18} />,
          permissionModule: "crm",
        },
      ],
    },
    {
      section: lang === "ar" ? "الإدارة" : "MANAGEMENT",
      items: [
        {
          path: "/dashboard/users",
          name: t.users || "Users",
          icon: <UserCog size={18} />,
          permissionModule: "users",
        },
        {
          path: "/dashboard/billing",
          name: t.billing || "Billing",
          icon: <CreditCard size={18} />,
          permissionModule: "billing",
        },
        {
          path: "/dashboard/landing",
          name: t.landingCustomizer.title || "Landing Customizer",
          icon: <PanelsTopLeft size={18} />,
          permissionModule: "landing",
        },
        {
          path: "/dashboard/settings",
          name: t.settings || "Settings",
          icon: <Settings size={18} />,
          permissionModule: "settings",
        },
      ],
    },
    {
      section: lang === "ar" ? "التطبيقات" : "APPS",
      items: [
        {
          path: "/dashboard/kanban",
          name: t.kanbanPage.title || "Kanban",
          icon: <KanbanSquare size={18} />,
          permissionModule: "kanban",
        },
        {
          path: "/dashboard/chat",
          name: t.chat || "Chat",
          icon: <MessageCircle size={18} />,
          permissionModule: "chat",
        },
        {
          path: "/dashboard/calendar",
          name: t.calendar,
          icon: <CalendarDays size={18} />,
          permissionModule: "calendar",
        },
        {
          path: "/dashboard/components",
          name: t.components || "Components",
          icon: <Boxes size={18} />,
          permissionModule: "components",
        },
        {
          path: "/dashboard/products",
          name: t.products,
          icon: <ShoppingBag size={18} />,
          permissionModule: "products",
        },
        {
          path: "/dashboard/orders",
          name: t.orders,
          icon: <ClipboardList size={18} />,
          permissionModule: "orders",
        },
      ],
    },
  ];

  const visibleMenuItems = menuItems
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const module = item.permissionModule;
        if (!module) return true;
        return hasPermission(user?.role, module, "view");
      }),
    }))
    .filter((group) => group.items.length > 0);

  // استخراج النصوص والقيم ديناميكياً مع وضع Fallback افتراضي
  const logoText = navbar?.logoText || "S";
  const brandName = navbar?.brandName || "SaaS-Core";
  const companyText = t?.landing?.navbar?.company || navbar?.company || t.premium;

  return (
    <aside
      className="w-64 h-full p-3 transition-all flex flex-col overflow-hidden flex-shrink-0"
      style={{
        background: "var(--bg-sidebar)",
        borderColor: "var(--border)",
      }}
    >
      {/* Logo & Brand Name Dynamic Section */}
      <div className="flex items-center justify-between mb-6 px-2 flex-shrink-0">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 font-black text-base">
            <span>{logoText}</span>
          </div>
          <div>
            <h1
              className="font-bold text-base leading-none"
              style={{ color: "var(--text-main)" }}
            >
              {brandName}
            </h1>
            <p className="text-[9px] opacity-60 uppercase tracking-widest mt-0.5">
              {companyText}
            </p>
          </div>
        </Link>

        {closeMenu && (
          <button
            type="button"
            onClick={closeMenu}
            className="lg:hidden p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <span className="text-xl">×</span>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-5 overflow-y-auto overflow-x-hidden pe-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {visibleMenuItems.map((group) => (
          <div key={group.section}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 px-2">
              {group.section}
            </p>

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                  <Link key={item.path} to={item.path} onClick={closeMenu}>
                    <motion.div
                      whileHover={{
                        x: lang === "ar" ? -3 : 3,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl transition-all overflow-hidden ${
                        isActive
                          ? "text-white"
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="ActiveSidebar"
                          className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-600/20"
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-2.5">
                        <div
                          className={`transition-transform group-hover:scale-110 ${
                            isActive ? "text-white" : ""
                          }`}
                        >
                          {item.icon}
                        </div>

                        <span className="text-xs md:text-sm font-medium">
                          {item.name}
                        </span>
                      </div>

                      <ChevronRight
                        size={14}
                        className={`relative z-10 transition-all ${
                          lang === "ar" ? "rotate-180" : ""
                        } ${
                          isActive
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 translate-x-2 ltr:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                        }`}
                      />
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;