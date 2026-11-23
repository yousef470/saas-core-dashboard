import { Link } from "react-router-dom";
import {
  ShoppingBag,
  CreditCard,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Package,
  FolderKanban,
  ArrowUpRight,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getPricing } from "../../services/pricingService";
import { getCustomerServices } from "../../services/customerServiceService";
import { getCustomerProjects } from "../../services/customerProjectService";
import { getProducts } from "../../services/productService";
import { getCustomerProductSales } from "../../services/customerProductSaleService";
import { getCustomers } from "../../services/crmService";

export default function CustomerDashboard() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const guestPortalData = isGuest ? user?.portalData || {} : {};

  const customerEmail = user?.email?.trim().toLowerCase();

  /* =========================
     Orders
  ========================= */

  const allOrders = isGuest ? [] : getOrders();

  const crmCustomers = isGuest ? [] : getCustomers();

  const crmCustomer = isGuest
    ? guestPortalData.customer || null
    : user?.id
      ? crmCustomers.find(
          (customer) =>
            String(customer?.accountUserId || "") === String(user.id),
        )
      : null;

  const orders = isGuest
    ? [...(guestPortalData.orders || [])].sort(
        (a, b) =>
          new Date(b?.createdAt || b?.date || 0) -
          new Date(a?.createdAt || a?.date || 0),
      )
    : customerEmail
      ? allOrders
          .filter(
            (order) =>
              order?.customerEmail?.trim().toLowerCase() === customerEmail,
          )
          .sort(
            (a, b) =>
              new Date(b?.createdAt || b?.date || 0) -
              new Date(a?.createdAt || a?.date || 0),
          )
      : [];

  /* =========================
     Plans
  ========================= */

  const plans = getPricing();

  const currentOrder = orders.find(
    (order) =>
      order?.status === "Completed" && order?.subscriptionStatus === "paid",
  );

  const currentPlan = currentOrder
    ? plans.find((plan) => plan.id === currentOrder.planId)
    : null;

  const crmPlan = crmCustomer?.planId
    ? plans.find((plan) => plan.id === crmCustomer.planId)
    : null;

  const planName = isGuest
    ? guestPortalData.subscription?.planName ||
      crmCustomer?.plan ||
      "-"
    : currentPlan?.name?.[lang] ||
      currentPlan?.name?.en ||
      currentOrder?.plan ||
      crmPlan?.name?.[lang] ||
      crmPlan?.name?.en ||
      crmCustomer?.plan ||
      "-";

  /* =========================
     Services
  ========================= */

  const allServices = isGuest ? [] : getCustomerServices();

  const services = isGuest
    ? guestPortalData.services || []
    : user?.id
      ? allServices.filter(
          (service) => String(service.customerId) === String(user.id),
        )
      : [];

  /* =========================
     Projects
  ========================= */

  const allProjects = isGuest ? [] : getCustomerProjects();

  const projects = isGuest
    ? guestPortalData.projects || []
    : user?.id
      ? allProjects.filter(
          (project) => String(project.customerId) === String(user.id),
        )
      : [];

  /* =========================
     Products
  ========================= */

  const allProducts = isGuest ? [] : getProducts();

  const products = isGuest
    ? guestPortalData.products || []
    : user?.id
      ? allProducts.filter(
          (product) => String(product.customerId) === String(user.id),
        )
      : [];

  /* =========================
     Product Sales
  ========================= */

  const allProductSales = isGuest ? [] : getCustomerProductSales();

  const productSales = isGuest
    ? [...(guestPortalData.productSales || [])].sort(
        (a, b) => new Date(b?.soldAt || 0) - new Date(a?.soldAt || 0),
      )
    : user?.id
      ? allProductSales
          .filter((sale) => String(sale.customerId) === String(user.id))
          .sort(
            (a, b) =>
              new Date(b?.soldAt || 0) - new Date(a?.soldAt || 0),
          )
      : [];

  /* =========================
     Spending
  ========================= */

  const totalSpent = orders.reduce((sum, order) => {
    const value = Number(String(order?.total || 0).replace("$", ""));

    return sum + (Number.isNaN(value) ? 0 : value);
  }, 0);

  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  /* =========================
     Helpers
  ========================= */

  const getServiceStatus = (status) => {
    const normalized = String(status || "").toLowerCase();

    if (normalized === "completed") {
      return {
        label: isArabic ? "مكتملة" : "Completed",
        className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      };
    }

    if (normalized === "pending") {
      return {
        label: isArabic ? "قيد التنفيذ" : "Pending",
        className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      };
    }

    if (normalized === "inactive") {
      return {
        label: isArabic ? "غير نشطة" : "Inactive",
        className: "bg-slate-500/10 text-slate-500 dark:text-slate-400",
      };
    }

    return {
      label: isArabic ? "نشطة" : "Active",
      className: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    };
  };

  const getProjectStatus = (status) => {
    const normalized = String(status || "").toLowerCase();

    if (normalized === "completed") {
      return {
        label: isArabic ? "مكتمل" : "Completed",
        className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      };
    }

    if (normalized === "pending") {
      return {
        label: isArabic ? "قيد الانتظار" : "Pending",
        className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      };
    }

    if (normalized === "cancelled") {
      return {
        label: isArabic ? "ملغي" : "Cancelled",
        className: "bg-red-500/10 text-red-600 dark:text-red-400",
      };
    }

    return {
      label: status || (isArabic ? "نشط" : "Active"),
      className: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    };
  };

  const formatSaleDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(isArabic ? "ar-EG" : "en-US");
  };

  return (
    <div className="space-y-6">
      {/* =========================
          Welcome
      ========================= */}

      <section
        className="
          relative overflow-hidden
          rounded-[28px]
          bg-gradient-to-r from-indigo-600 to-violet-600
          px-6 py-7 sm:px-8 sm:py-8
          text-white
          shadow-lg shadow-indigo-500/10
        "
      >
        <div className="absolute -top-24 -end-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-28 start-1/3 h-52 w-52 rounded-full bg-violet-300/10 blur-3xl" />

        <div className="relative">
          <p className="mb-2 text-sm font-medium text-white/70">
            {isArabic ? "مرحباً بعودتك" : "Welcome back"}
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {user?.name || (isArabic ? "عميلنا العزيز" : "Welcome")}
          </h1>

          <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/75">
            {isArabic
              ? "تابع اشتراكك وطلباتك وخدماتك ومشاريعك من مكان واحد."
              : "Manage your subscription, orders, services and projects from one place."}
          </p>
        </div>
      </section>

      {/* =========================
          Current Plan
      ========================= */}

      <section
        className="
          rounded-[26px]
          bg-[var(--bg-card)]
          p-5 sm:p-6
          shadow-sm
        "
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div
              className="
                flex h-12 w-12 shrink-0 items-center justify-center
                rounded-2xl
                bg-indigo-500/10
                text-indigo-600
                dark:text-indigo-400
              "
            >
              <CreditCard size={22} />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isArabic ? "خطتك الحالية" : "Current Plan"}
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                {planName}
              </h2>
            </div>
          </div>

          <Link
            to="/portal/subscription"
            className="
              inline-flex items-center justify-center gap-2
              rounded-xl
              bg-indigo-500/10
              px-4 py-2.5
              text-sm font-semibold
              text-indigo-600
              transition
              hover:bg-indigo-500/15
              dark:text-indigo-400
            "
          >
            {isArabic ? "عرض الاشتراك" : "View Subscription"}
            <ArrowIcon size={16} />
          </Link>
        </div>
      </section>

      {/* =========================
          Stats
      ========================= */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={isArabic ? "إجمالي الطلبات" : "Total Orders"}
          value={orders.length}
          icon={<ShoppingBag size={21} />}
        />

        <StatCard
          title={isArabic ? "إجمالي المدفوعات" : "Total Spent"}
          value={`$${totalSpent.toFixed(2)}`}
          icon={<DollarSign size={21} />}
        />

        <StatCard
          title={isArabic ? "منتجاتي" : "My Products"}
          value={products.length}
          icon={<Package size={21} />}
          to="/portal/products"
        />

        <StatCard
          title={isArabic ? "مشاريعي" : "My Projects"}
          value={projects.length}
          icon={<FolderKanban size={21} />}
          to="/portal/services"
        />
      </div>

      {/* =========================
          Services
      ========================= */}

      <section
        className="
          rounded-[26px]
          bg-[var(--bg-card)]
          p-5 sm:p-6
          shadow-sm
        "
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isArabic ? "الخدمات" : "Services"}
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "خدماتي" : "My Services"}
            </h2>
          </div>

          <Link
            to="/portal/services"
            className="
              inline-flex items-center gap-1.5
              text-sm font-semibold
              text-indigo-600
              hover:text-indigo-700
              dark:text-indigo-400
            "
          >
            {isArabic ? "عرض الكل" : "View All"}
            <ArrowIcon size={15} />
          </Link>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl bg-[var(--bg-main)] px-5 py-8 text-center">
            <Briefcase size={28} className="mx-auto mb-3 text-slate-400" />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isArabic
                ? "لا توجد خدمات مرتبطة بحسابك حالياً."
                : "No services are currently assigned to your account."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {services.slice(0, 4).map((service) => {
              const status = getServiceStatus(service.status);

              return (
                <div
                  key={service.id}
                  className="
                    rounded-2xl
                    bg-[var(--bg-main)]
                    p-4
                    transition
                    hover:-translate-y-0.5
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900 dark:text-white">
                        {service.name}
                      </h3>

                      {service.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                          {service.description}
                        </p>
                      )}
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                    {service.price !== undefined && service.price !== null && (
                      <span>
                        {isArabic ? "السعر" : "Price"}:{" "}
                        <strong className="font-semibold text-slate-700 dark:text-slate-200">
                          ${service.price}
                        </strong>
                      </span>
                    )}

                    {service.startDate && (
                      <span>
                        {isArabic ? "البداية" : "Start"}: {service.startDate}
                      </span>
                    )}

                    {service.endDate && (
                      <span>
                        {isArabic ? "النهاية" : "End"}: {service.endDate}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* =========================
          Projects
      ========================= */}

      <section
        className="
          rounded-[26px]
          bg-[var(--bg-card)]
          p-5 sm:p-6
          shadow-sm
        "
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isArabic ? "المشاريع" : "Projects"}
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "مشاريعي" : "My Projects"}
            </h2>
          </div>

          <Link
            to="/portal/services"
            className="
              inline-flex items-center gap-1.5
              text-sm font-semibold
              text-indigo-600
              hover:text-indigo-700
              dark:text-indigo-400
            "
          >
            {isArabic ? "عرض الكل" : "View All"}
            <ArrowIcon size={15} />
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl bg-[var(--bg-main)] px-5 py-8 text-center">
            <FolderKanban size={28} className="mx-auto mb-3 text-slate-400" />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isArabic
                ? "لا توجد مشاريع مرتبطة بحسابك حالياً."
                : "No projects are currently assigned to your account."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {projects.slice(0, 4).map((project) => {
              const status = getProjectStatus(project.status);

              return (
                <div
                  key={project.id}
                  className="
                    rounded-2xl
                    bg-[var(--bg-main)]
                    p-4
                    transition
                    hover:-translate-y-0.5
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900 dark:text-white">
                        {project.name}
                      </h3>

                      {project.description && (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
                          {project.description}
                        </p>
                      )}
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                    {project.startDate && (
                      <span>
                        {isArabic ? "البداية" : "Start"}: {project.startDate}
                      </span>
                    )}

                    {project.endDate && (
                      <span>
                        {isArabic ? "النهاية" : "End"}: {project.endDate}
                      </span>
                    )}

                    {project.budget !== undefined &&
                      project.budget !== null && (
                        <span>
                          {isArabic ? "الميزانية" : "Budget"}:{" "}
                          <strong className="font-semibold text-slate-700 dark:text-slate-200">
                            ${project.budget}
                          </strong>
                        </span>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* =========================
          Quick Actions
      ========================= */}

      <section>
        <div className="mb-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isArabic ? "اختصارات" : "Shortcuts"}
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
            {isArabic ? "إجراءات سريعة" : "Quick Actions"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <QuickAction
            to="/portal/orders"
            icon={<ShoppingBag size={19} />}
            title={isArabic ? "طلباتي" : "My Orders"}
          />

          <QuickAction
            to="/portal/subscription"
            icon={<CreditCard size={19} />}
            title={isArabic ? "الاشتراك" : "Subscription"}
          />

          <QuickAction
            to="/portal/services"
            icon={<Briefcase size={19} />}
            title={isArabic ? "خدماتي ومشاريعي" : "My Services"}
          />

          <QuickAction
            to="/portal/account"
            icon={<ArrowUpRight size={19} />}
            title={isArabic ? "حسابي" : "My Account"}
          />
        </div>
      </section>

      {/* =========================
          Recent Orders
      ========================= */}

      <section
        className="
          rounded-[26px]
          bg-[var(--bg-card)]
          p-5 sm:p-6
          shadow-sm
        "
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isArabic ? "المعاملات" : "Transactions"}
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "آخر الطلبات" : "Recent Orders"}
            </h2>
          </div>

          <Link
            to="/portal/orders"
            className="
              inline-flex items-center gap-1.5
              text-sm font-semibold
              text-indigo-600
              hover:text-indigo-700
              dark:text-indigo-400
            "
          >
            {isArabic ? "عرض الكل" : "View All"}
            <ArrowIcon size={15} />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl bg-[var(--bg-main)] px-5 py-8 text-center">
            <ShoppingBag size={28} className="mx-auto mb-3 text-slate-400" />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isArabic
                ? "لا توجد طلبات حتى الآن."
                : "You don't have any orders yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 5).map((order) => (
              <div
                key={order.id}
                className="
                  flex flex-col gap-3
                  rounded-2xl
                  bg-[var(--bg-main)]
                  p-4
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {order.orderId || order.id}
                  </p>

                  <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                    {order.plan || (isArabic ? "طلب" : "Order")}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${order.total || "0.00"}
                  </span>

                  <span
                    className={`
                      rounded-full px-2.5 py-1
                      text-xs font-medium
                      ${
                        order.status === "Completed"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : order.status === "Pending"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : order.status === "Cancelled"
                              ? "bg-red-500/10 text-red-600 dark:text-red-400"
                              : "bg-slate-500/10 text-slate-500 dark:text-slate-400"
                      }
                    `}
                  >
                    {order.status === "Completed"
                      ? isArabic
                        ? "مكتمل"
                        : "Completed"
                      : order.status === "Pending"
                        ? isArabic
                          ? "قيد الانتظار"
                          : "Pending"
                        : order.status === "Cancelled"
                          ? isArabic
                            ? "ملغي"
                            : "Cancelled"
                          : order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =========================
          Recent Product Sales
      ========================= */}

      <section
        className="
          rounded-[26px]
          bg-[var(--bg-card)]
          p-5 sm:p-6
          shadow-sm
        "
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isArabic ? "مبيعات المنتجات" : "Product Sales"}
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "آخر عمليات البيع" : "Recent Product Sales"}
            </h2>
          </div>

          <Link
            to="/portal/products"
            className="
              inline-flex items-center gap-1.5
              text-sm font-semibold
              text-indigo-600
              hover:text-indigo-700
              dark:text-indigo-400
            "
          >
            {isArabic ? "عرض الكل" : "View All"}
            <ArrowIcon size={15} />
          </Link>
        </div>

        {productSales.length === 0 ? (
          <div className="rounded-2xl bg-[var(--bg-main)] px-5 py-8 text-center">
            <Package size={28} className="mx-auto mb-3 text-slate-400" />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isArabic
                ? "لا توجد عمليات بيع للمنتجات حتى الآن."
                : "No product sales have been recorded yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {productSales.slice(0, 5).map((sale) => (
              <div
                key={sale.id}
                className="
                  flex flex-col gap-3
                  rounded-2xl
                  bg-[var(--bg-main)]
                  p-4
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {sale.productName || (isArabic ? "منتج" : "Product")}
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {isArabic ? "الكمية" : "Quantity"}: {sale.quantity || 0}
                    <span className="mx-2">•</span>
                    {formatSaleDate(sale.soldAt)}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-end">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      ${Number(sale.total || 0).toFixed(2)}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {isArabic ? "سعر الوحدة" : "Unit Price"}: $
                      {Number(sale.unitPrice || 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* =========================
   Stat Card
========================= */

function StatCard({ title, value, icon, to }) {
  const content = (
    <div
      className="
        rounded-[22px]
        bg-[var(--bg-card)]
        p-5
        shadow-sm
        transition
        hover:-translate-y-0.5
      "
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
        </div>

        <div
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-xl
            bg-indigo-500/10
            text-indigo-600
            dark:text-indigo-400
          "
        >
          {icon}
        </div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block">
        {content}
      </Link>
    );
  }

  return content;
}

/* =========================
   Quick Action
========================= */

function QuickAction({ to, icon, title }) {
  return (
    <Link
      to={to}
      className="
        group
        flex items-center gap-3
        rounded-2xl
        bg-[var(--bg-card)]
        p-4
        shadow-sm
        transition
        hover:-translate-y-0.5
      "
    >
      <div
        className="
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-xl
          bg-indigo-500/10
          text-indigo-600
          transition
          group-hover:bg-indigo-500/15
          dark:text-indigo-400
        "
      >
        {icon}
      </div>

      <span className="font-medium text-slate-800 dark:text-slate-200">
        {title}
      </span>

      <ArrowUpRight
        size={16}
        className="
          ms-auto
          text-slate-400
          transition
          group-hover:text-indigo-500
        "
      />
    </Link>
  );
}