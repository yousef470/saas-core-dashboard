import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getPricing } from "../../services/pricingService";
import { getCustomerServices } from "../../services/customerServiceService";
import { getCustomerProjects } from "../../services/customerProjectService";
import { getProducts } from "../../services/productService";
import { getCustomerProductSales } from "../../services/customerProductSaleService";
import { getCustomers } from "../../services/crmService";

import WelcomeSection from "../../components/portal/CustomerDashboard/WelcomeSection";
import CurrentPlanSection from "../../components/portal/CustomerDashboard/CurrentPlanSection";
import StatsSection from "../../components/portal/CustomerDashboard/StatsSection";
import ServicesSection from "../../components/portal/CustomerDashboard/ServicesSection";
import ProjectsSection from "../../components/portal/CustomerDashboard/ProjectsSection";
import QuickActionsSection from "../../components/portal/CustomerDashboard/QuickActionsSection";
import RecentOrdersSection from "../../components/portal/CustomerDashboard/RecentOrdersSection";
import RecentProductSalesSection from "../../components/portal/CustomerDashboard/RecentProductSalesSection";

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
      order?.status === "Completed" &&
      order?.subscriptionStatus === "paid",
  );

  const currentPlan = currentOrder
    ? plans.find((plan) => plan.id === currentOrder.planId)
    : null;

  const crmPlan = crmCustomer?.planId
    ? plans.find((plan) => plan.id === crmCustomer.planId)
    : null;

  const planName = isGuest
    ? guestPortalData.subscription?.planName || crmCustomer?.plan || "-"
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
          .sort((a, b) => new Date(b?.soldAt || 0) - new Date(a?.soldAt || 0))
      : [];

  /* =========================
     Spending
  ========================= */

  const totalSpent = orders.reduce((sum, order) => {
    const value = Number(String(order?.total || 0).replace("$", ""));

    return sum + (Number.isNaN(value) ? 0 : value);
  }, 0);

  /* =========================
     Helpers
  ========================= */

  const formatSaleDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(isArabic ? "ar-EG" : "en-US");
  };

  /* =========================
     Render
  ========================= */

  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-6">
      <WelcomeSection user={user} isArabic={isArabic} />

      <CurrentPlanSection
        planName={planName}
        isArabic={isArabic}
      />

      <StatsSection
        orders={orders}
        totalSpent={totalSpent}
        products={products}
        projects={projects}
        isArabic={isArabic}
      />

      <ServicesSection
        services={services}
        isArabic={isArabic}
      />

      <ProjectsSection
        projects={projects}
        isArabic={isArabic}
      />

      <QuickActionsSection isArabic={isArabic} />

      <RecentOrdersSection
        orders={orders}
        isArabic={isArabic}
      />

      <RecentProductSalesSection
        productSales={productSales}
        isArabic={isArabic}
        formatSaleDate={formatSaleDate}
      />
    </div>
  );
}