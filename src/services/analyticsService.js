import { getCustomers } from "./crmService";
import { getPricing } from "./pricingService";
import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const normalize = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

// --------------------------------------------------
// Order Status
// --------------------------------------------------

const isCompletedOrder = (order) => {
  const status = normalize(order?.status);

  return [
    "completed",
    "complete",
    "paid",
    "success",
    "successful",
  ].includes(status);
};

const isCancelledOrder = (order) => {
  const status = normalize(order?.status);

  return [
    "cancelled",
    "canceled",
    "failed",
    "refunded",
  ].includes(status);
};

const isPendingOrder = (order) => {
  const status = normalize(order?.status);

  return [
    "pending",
    "processing",
    "unpaid",
  ].includes(status);
};

// --------------------------------------------------
// Customer Status
// --------------------------------------------------

const getCustomerStatus = (customer) =>
  normalize(customer?.status);

// --------------------------------------------------
// Plan Matching
// --------------------------------------------------

const getPlanNames = (plan) => {
  const name = plan?.name;

  if (!name) {
    return [];
  }

  if (typeof name === "object") {
    return [
      normalize(name.en),
      normalize(name.ar),
    ].filter(Boolean);
  }

  return [normalize(name)].filter(Boolean);
};

const customerMatchesPlan = (customer, plan) => {
  const planId = normalize(plan?.id);

  if (!planId) {
    return false;
  }

  const customerPlanId = normalize(customer?.planId);

  if (customerPlanId && customerPlanId === planId) {
    return true;
  }

  const customerPlan = normalize(customer?.plan);

  if (customerPlan && customerPlan === planId) {
    return true;
  }

  if (!customerPlan) {
    return false;
  }

  const planNames = getPlanNames(plan);

  return planNames.includes(customerPlan);
};

const orderMatchesPlan = (order, plan) => {
  const planId = normalize(plan?.id);

  const orderPlanId = normalize(order?.planId);

  if (
    orderPlanId &&
    planId &&
    orderPlanId === planId
  ) {
    return true;
  }

  const orderPlanName = normalize(
    order?.plan ||
      order?.planName ||
      order?.subscriptionPlan
  );

  if (!orderPlanName) {
    return false;
  }

  const planNames = getPlanNames(plan);

  return planNames.includes(orderPlanName);
};

// --------------------------------------------------
// Real Orders Only
// --------------------------------------------------

const getRealOrders = () => {
  const saved = localStorage.getItem("orders");

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(
      "Failed to parse analytics orders:",
      error
    );

    return [];
  }
};

// --------------------------------------------------
// Growth
// --------------------------------------------------

const calculateGrowth = (current, previous) => {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }

  return ((current - previous) / previous) * 100;
};

// --------------------------------------------------
// Main Analytics
// --------------------------------------------------

export const getAnalyticsData = (isGuest = false) => {
  // Guest uses isolated mock data.
  // Real accounts continue using the existing services.
  const customers = isGuest
    ? [...mockAdminDashboardData.customers]
    : getCustomers();

  const orders = isGuest
    ? [...mockAdminDashboardData.orders]
    : getRealOrders();

  const pricing = isGuest
    ? [...mockAdminDashboardData.pricing]
    : getPricing();

  // ==================================================
  // CUSTOMERS
  // ==================================================

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) =>
      getCustomerStatus(customer) === "active"
  ).length;

  const pendingCustomers = customers.filter(
    (customer) =>
      getCustomerStatus(customer) === "pending"
  ).length;

  const cancelledCustomers = customers.filter((customer) =>
    ["cancelled", "canceled"].includes(
      getCustomerStatus(customer)
    )
  ).length;

  const activeRate =
    totalCustomers > 0
      ? (activeCustomers / totalCustomers) * 100
      : 0;

  // ==================================================
  // ORDERS
  // ==================================================

  const totalOrders = orders.length;

  const completedOrders = orders.filter(isCompletedOrder);
  const pendingOrders = orders.filter(isPendingOrder);
  const cancelledOrders = orders.filter(isCancelledOrder);

  const completedOrderCount = completedOrders.length;
  const pendingOrderCount = pendingOrders.length;
  const cancelledOrderCount = cancelledOrders.length;

  // ==================================================
  // REVENUE
  // ==================================================

  const totalRevenue = customers
    .filter(
      (customer) =>
        getCustomerStatus(customer) === "active"
    )
    .reduce(
      (sum, customer) =>
        sum + Number(customer.revenue || 0),
      0
    );

  const pendingRevenue = customers
    .filter(
      (customer) =>
        getCustomerStatus(customer) === "pending"
    )
    .reduce(
      (sum, customer) =>
        sum + Number(customer.revenue || 0),
      0
    );

  const cancelledRevenue = customers
    .filter((customer) =>
      ["cancelled", "canceled"].includes(
        getCustomerStatus(customer)
      )
    )
    .reduce(
      (sum, customer) =>
        sum + Number(customer.revenue || 0),
      0
    );

  const averageOrderValue =
    completedOrderCount > 0
      ? totalRevenue / completedOrderCount
      : 0;

  // ==================================================
  // MONTHLY REVENUE
  // ==================================================

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const currentYear = new Date().getFullYear();

  const revenueByMonth = months.map((month, index) => {
    const revenue = customers
      .filter((customer) => {
        if (getCustomerStatus(customer) !== "active") {
          return false;
        }

        if (!customer?.createdAt) {
          return false;
        }

        const date = new Date(customer.createdAt);

        if (Number.isNaN(date.getTime())) {
          return false;
        }

        return (
          date.getFullYear() === currentYear &&
          date.getMonth() === index
        );
      })
      .reduce(
        (sum, customer) =>
          sum + Number(customer.revenue || 0),
        0
      );

    return {
      month,
      revenue,
    };
  });

  // ==================================================
  // REVENUE GROWTH
  // ==================================================

  const currentMonthIndex = new Date().getMonth();

  const currentMonthRevenue =
    revenueByMonth[currentMonthIndex]?.revenue || 0;

  const previousMonthIndex = currentMonthIndex - 1;

  const previousMonthRevenue =
    previousMonthIndex >= 0
      ? revenueByMonth[previousMonthIndex]?.revenue || 0
      : 0;

  const revenueGrowth = calculateGrowth(
    currentMonthRevenue,
    previousMonthRevenue
  );

  // ==================================================
  // PLAN ANALYTICS
  // ==================================================

  const planStats = pricing.map((plan) => {
    const planCustomers = customers.filter((customer) =>
      customerMatchesPlan(customer, plan)
    );

    const planOrders = completedOrders.filter((order) =>
      orderMatchesPlan(order, plan)
    );

    const revenue = planCustomers
      .filter(
        (customer) =>
          getCustomerStatus(customer) === "active"
      )
      .reduce(
        (sum, customer) =>
          sum + Number(customer.revenue || 0),
        0
      );

    const customerCount = planCustomers.length;
    const orderCount = planOrders.length;

    return {
      id: plan.id,
      name: plan.name,
      price: Number(plan.price) || 0,
      customers: customerCount,
      orders: orderCount,
      revenue,

      customerShare:
        totalCustomers > 0
          ? (customerCount / totalCustomers) * 100
          : 0,

      revenueShare:
        totalRevenue > 0
          ? (revenue / totalRevenue) * 100
          : 0,
    };
  });

  // ==================================================
  // PLAN DISTRIBUTION
  // ==================================================

  const planDistribution = planStats.map((plan) => ({
    id: plan.id,
    name: plan.name,
    value: plan.customers,
    customers: plan.customers,

    percentage:
      totalCustomers > 0
        ? (plan.customers / totalCustomers) * 100
        : 0,
  }));

  // ==================================================
  // CUSTOMER STATUS
  // ==================================================

  const customerStatus = [
    {
      name: "Active",
      value: activeCustomers,
    },
    {
      name: "Pending",
      value: pendingCustomers,
    },
    {
      name: "Canceled",
      value: cancelledCustomers,
    },
  ];

  // ==================================================
  // ORDER STATUS
  // ==================================================

  const acquisitionData = [
    {
      name: "Completed",
      value: completedOrderCount,
    },
    {
      name: "Pending",
      value: pendingOrderCount,
    },
    {
      name: "Cancelled",
      value: cancelledOrderCount,
    },
  ];

  // ==================================================
  // CONVERSION
  // ==================================================

  const conversionRate =
    totalCustomers > 0
      ? (completedOrderCount / totalCustomers) * 100
      : 0;

  // ==================================================
  // BEST PLAN
  // ==================================================

  const bestPlan =
    [...planStats]
      .filter(
        (plan) =>
          plan.customers > 0 && plan.revenue > 0
      )
      .sort((a, b) => b.revenue - a.revenue)[0] ||
    null;

  // ==================================================
  // ACTIVE PLANS
  // ==================================================

  const activePlans = planStats.filter(
    (plan) => plan.customers > 0
  ).length;

  // ==================================================
  // INSIGHTS
  // ==================================================

  const insights = {
    totalUsers: totalCustomers,
    activeUsers: activeCustomers,
    pendingUsers: pendingCustomers,
    cancelledUsers: cancelledCustomers,
    activeRate,
    activePlans,
    revenueGrowth,
    conversionRate,
    averageOrderValue,
    totalRevenue,
    bestPlan,
  };

  // ==================================================
  // RETURN
  // ==================================================

  return {
    customers: {
      total: totalCustomers,
      active: activeCustomers,
      pending: pendingCustomers,
      cancelled: cancelledCustomers,
      activeRate,
    },

    orders: {
      total: totalOrders,
      completed: completedOrderCount,
      pending: pendingOrderCount,
      cancelled: cancelledOrderCount,
      conversionRate,
    },

    revenue: {
      total: totalRevenue,
      pending: pendingRevenue,
      cancelled: cancelledRevenue,
      averageOrderValue,
      growth: revenueGrowth,
    },

    plans: planStats,
    planDistribution,
    customerStatus,
    acquisitionData,
    revenueByMonth,
    insights,

    raw: {
      customers,
      orders,
      pricing,
    },
  };
};

export default getAnalyticsData;