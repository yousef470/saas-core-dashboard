const API_URL = "http://localhost:5000/api/dashboard";

// ==================================================
// Existing API methods
// ==================================================

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/stats`);
  return res.json();
};

export const getRevenueData = async () => {
  const res = await fetch(`${API_URL}/revenue`);
  return res.json();
};

export const getSubscriptions = async () => {
  const res = await fetch(`${API_URL}/subscriptions`);
  return res.json();
};

export const getTeamMembers = async () => {
  const res = await fetch(`${API_URL}/team`);
  return res.json();
};

export const getTransactions = async () => {
  const res = await fetch(`${API_URL}/transactions`);
  return res.json();
};

export const getNotifications = async () => {
  const res = await fetch(`${API_URL}/notifications`);
  return res.json();
};

// ==================================================
// LocalStorage Dashboard Data
// ==================================================

import { getCustomers, getRevenueStats } from "./crmService";
import { getOrders } from "./orderService";
import { getPricing } from "./pricingService";

import {
  getWithdrawals,
  getTotalWithdrawals,
} from "./billingService";

import { getUsers } from "./userService";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const cleanAmount = (value) => {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  if (typeof value === "number") {
    return value;
  }

  return Number(String(value).replace(/[^0-9.-]/g, "")) || 0;
};

const isCompletedOrder = (order) => {
  const status = String(order?.status || "")
    .trim()
    .toLowerCase();

  return [
    "completed",
    "complete",
    "paid",
    "success",
    "successful",
  ].includes(status);
};

const isPendingOrder = (order) => {
  const status = String(order?.status || "")
    .trim()
    .toLowerCase();

  return [
    "pending",
    "processing",
    "unpaid",
  ].includes(status);
};

const isSubscriptionOrder = (order) => {
  return (
    String(order?.subscriptionStatus || "").toLowerCase() ===
    "paid"
  );
};

const getGrowthPercentage = (current, previous) => {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }

  return ((current - previous) / previous) * 100;
};

const getMonthRange = (offset = 0) => {
  const date = new Date();

  date.setMonth(date.getMonth() + offset);

  const year = date.getFullYear();
  const month = date.getMonth();

  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 1);

  return { start, end };
};

const isDateInRange = (dateValue, range) => {
  if (!dateValue) return false;

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date >= range.start && date < range.end;
};

// --------------------------------------------------
// Main Dashboard Data
// --------------------------------------------------

export const getDashboardData = (isGuest = false) => {
  // -----------------------------------------------
  // Data Sources
  // -----------------------------------------------

  const customers = isGuest
    ? mockAdminDashboardData.customers
    : getCustomers() || [];

  const orders = isGuest
    ? mockAdminDashboardData.orders
    : getOrders() || [];

  const pricing = isGuest
    ? mockAdminDashboardData.pricing
    : getPricing() || [];

  const users = isGuest
    ? mockAdminDashboardData.users
    : getUsers() || [];

  const withdrawals = isGuest
    ? mockAdminDashboardData.withdrawals
    : getWithdrawals() || [];

  // -----------------------------------------------
  // CRM Statistics
  // -----------------------------------------------

  const crmStats = isGuest
    ? {
        customers,

        totalRevenue: customers
          .filter(
            (customer) =>
              String(customer?.status || "").toLowerCase() ===
              "active",
          )
          .reduce(
            (sum, customer) =>
              sum + cleanAmount(customer.revenue),
            0,
          ),

        pendingRevenue: 0,

        activeCustomers: customers.filter(
          (customer) =>
            String(customer?.status || "").toLowerCase() ===
            "active",
        ).length,

        totalCustomers: customers.length,
      }
    : getRevenueStats() || {
        customers: [],
        totalRevenue: 0,
        pendingRevenue: 0,
        activeCustomers: 0,
        totalCustomers: 0,
      };

  // -----------------------------------------------
  // Customers
  // -----------------------------------------------

  const totalCustomers =
    Number(crmStats.totalCustomers) || customers.length;

  const activeCustomers =
    Number(crmStats.activeCustomers) ||
    customers.filter(
      (customer) =>
        String(customer?.status || "").toLowerCase() ===
        "active",
    ).length;

  // -----------------------------------------------
  // Orders
  // -----------------------------------------------

  const completedOrders = orders.filter(isCompletedOrder);
  const pendingOrders = orders.filter(isPendingOrder);

  const totalOrders = orders.length;
  const completedOrderCount = completedOrders.length;
  const pendingOrderCount = pendingOrders.length;

  // -----------------------------------------------
  // Current / Previous Month
  // -----------------------------------------------

  const currentMonth = getMonthRange(0);
  const previousMonth = getMonthRange(-1);

  // Customers

  const currentMonthCustomers = customers.filter(
    (customer) =>
      isDateInRange(customer.createdAt, currentMonth),
  ).length;

  const previousMonthCustomers = customers.filter(
    (customer) =>
      isDateInRange(customer.createdAt, previousMonth),
  ).length;

  // Active Customers

  const currentMonthActiveCustomers = customers.filter(
    (customer) =>
      String(customer?.status || "").toLowerCase() ===
        "active" &&
      isDateInRange(customer.createdAt, currentMonth),
  ).length;

  const previousMonthActiveCustomers = customers.filter(
    (customer) =>
      String(customer?.status || "").toLowerCase() ===
        "active" &&
      isDateInRange(customer.createdAt, previousMonth),
  ).length;

  // Orders

  const currentMonthOrders = orders.filter(
    (order) =>
      isDateInRange(
        order.createdAt || order.date,
        currentMonth,
      ),
  ).length;

  const previousMonthOrders = orders.filter(
    (order) =>
      isDateInRange(
        order.createdAt || order.date,
        previousMonth,
      ),
  ).length;

  // Revenue

  const currentMonthRevenue = completedOrders
    .filter((order) =>
      isDateInRange(
        order.createdAt || order.date,
        currentMonth,
      ),
    )
    .reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  const previousMonthRevenue = completedOrders
    .filter((order) =>
      isDateInRange(
        order.createdAt || order.date,
        previousMonth,
      ),
    )
    .reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  // -----------------------------------------------
  // Growth
  // -----------------------------------------------

  const growth = {
    customers: getGrowthPercentage(
      currentMonthCustomers,
      previousMonthCustomers,
    ),

    activeCustomers: getGrowthPercentage(
      currentMonthActiveCustomers,
      previousMonthActiveCustomers,
    ),

    orders: getGrowthPercentage(
      currentMonthOrders,
      previousMonthOrders,
    ),

    revenue: getGrowthPercentage(
      currentMonthRevenue,
      previousMonthRevenue,
    ),
  };

  // -----------------------------------------------
  // Revenue
  // -----------------------------------------------

  // Orders are the single source of truth for financial data.
  // CRM stores customer/subscription information only.

  const completedSubscriptionOrders = completedOrders.filter(
    isSubscriptionOrder,
  );

  const completedProductOrders = completedOrders.filter(
    (order) => !isSubscriptionOrder(order),
  );

  const pendingSubscriptionOrders = pendingOrders.filter(
    isSubscriptionOrder,
  );

  const pendingProductOrders = pendingOrders.filter(
    (order) => !isSubscriptionOrder(order),
  );

  const subscriptionRevenue =
    completedSubscriptionOrders.reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  const productRevenue =
    completedProductOrders.reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  const pendingSubscriptionRevenue =
    pendingSubscriptionOrders.reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  const pendingProductRevenue =
    pendingProductOrders.reduce(
      (sum, order) =>
        sum + cleanAmount(order.total),
      0,
    );

  const grossRevenue =
    subscriptionRevenue + productRevenue;

  const pendingRevenue =
    pendingSubscriptionRevenue +
    pendingProductRevenue;

  // -----------------------------------------------
  // Withdrawals
  // -----------------------------------------------

  const totalWithdrawn = isGuest
    ? withdrawals
        .filter(
          (withdrawal) =>
            String(withdrawal?.status || "").toLowerCase() ===
            "completed",
        )
        .reduce(
          (sum, withdrawal) =>
            sum + cleanAmount(withdrawal.amount),
          0,
        )
    : getTotalWithdrawals();

  const availableBalance = Math.max(
    0,
    grossRevenue - totalWithdrawn,
  );

  // -----------------------------------------------
  // Dynamic Plans
  // -----------------------------------------------

  const plans = pricing.map((plan) => ({
    id: plan.id,
    name: plan.name,
    price: Number(plan.price) || 0,
    popular: Boolean(plan.popular),
  }));

  // -----------------------------------------------
  // Team
  // -----------------------------------------------

  const teamMembers = users
    .slice(0, 5)
    .map((teamMember) => ({
      name: teamMember.name,
      role: teamMember.role,
      status: teamMember.status,
      image: teamMember.avatar,
    }));

  // -----------------------------------------------
  // Transactions
  // -----------------------------------------------

  const orderTransactions = orders
    .slice()
    .sort((a, b) => {
      const dateA = new Date(
        a?.createdAt || a?.date || 0,
      );

      const dateB = new Date(
        b?.createdAt || b?.date || 0,
      );

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((order) => ({
      id: order.id || order.orderId,

      user:
        order.customer?.fullName ||
        order.customer?.name ||
        order.customerName ||
        order.customer?.email ||
        order.customerEmail ||
        "Walk-in Customer",

      amount: cleanAmount(order.total),

      status: order.status || "Pending",

      type: "order",

      createdAt:
        order.createdAt ||
        order.date ||
        null,
    }));

  const withdrawalTransactions = withdrawals
    .slice()
    .sort((a, b) => {
      const dateA = new Date(
        a?.createdAt || a?.date || 0,
      );

      const dateB = new Date(
        b?.createdAt || b?.date || 0,
      );

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((withdrawal) => ({
      id:
        withdrawal.referenceId ||
        withdrawal.id,

      user: "Merchant Account",

      amount: Number(withdrawal.amount) || 0,

      status: withdrawal.status || "Completed",

      type: "withdrawal",

      createdAt:
        withdrawal.createdAt ||
        withdrawal.date ||
        null,
    }));

  const transactions = [
    ...orderTransactions,
    ...withdrawalTransactions,
  ]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5);

  // -----------------------------------------------
  // Activity Timeline
  // -----------------------------------------------

  const orderActivities = orders
    .slice()
    .sort((a, b) => {
      const dateA = new Date(
        a?.createdAt || a?.date || 0,
      );

      const dateB = new Date(
        b?.createdAt || b?.date || 0,
      );

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((order) => ({
      id:
        order.id ||
        order.orderId ||
        `order-${order.createdAt}`,

      action: "newOrder",

      description:
        order.customer?.fullName ||
        order.customer?.name ||
        order.customerName ||
        order.customer?.email ||
        order.customerEmail ||
        "New customer order",

      createdAt:
        order.createdAt ||
        order.date ||
        null,

      type: "order",
    }));

  const withdrawalActivities = withdrawals
    .slice()
    .sort((a, b) => {
      const dateA = new Date(
        a?.createdAt || a?.date || 0,
      );

      const dateB = new Date(
        b?.createdAt || b?.date || 0,
      );

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((withdrawal) => ({
      id:
        withdrawal.referenceId ||
        withdrawal.id ||
        `withdrawal-${withdrawal.createdAt}`,

      action: "withdrawal",

      description:
        `$${Number(withdrawal.amount || 0).toLocaleString()} withdrawn from available balance`,

      createdAt:
        withdrawal.createdAt ||
        withdrawal.date ||
        null,

      type: "withdrawal",
    }));

  const customerActivities = customers
    .slice()
    .sort((a, b) => {
      const dateA = new Date(a?.createdAt || 0);
      const dateB = new Date(b?.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((customer) => ({
      id:
        `customer-${customer.id || customer.email || customer.createdAt}`,

      action: "newCustomer",

      description:
        customer.fullName ||
        customer.name ||
        customer.email ||
        "New customer registered",

      createdAt:
        customer.createdAt ||
        null,

      type: "customer",
    }));

  const employeeActivities = users
    .filter(
      (teamMember) =>
        teamMember.accountType === "employee" &&
        String(teamMember.role || "").toLowerCase() !==
          "owner",
    )
    .slice()
    .sort((a, b) => {
      const dateA = new Date(a?.createdAt || 0);
      const dateB = new Date(b?.createdAt || 0);

      return dateB - dateA;
    })
    .slice(0, 5)
    .map((employee) => ({
      id:
        `employee-${employee.id || employee.email || employee.createdAt}`,

      action: "employeeAdded",

      description:
        employee.name ||
        employee.email ||
        "New employee",

      createdAt:
        employee.createdAt ||
        null,

      type: "employee",
    }));

  const activities = [
    ...orderActivities,
    ...withdrawalActivities,
    ...customerActivities,
    ...employeeActivities,
  ]
    .filter((activity) => activity.createdAt)
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);

      return dateB - dateA;
    })
    .slice(0, 8);

  // -----------------------------------------------
  // Return
  // -----------------------------------------------

  return {
    customers,
    orders,
    pricing,
    users,
    withdrawals,

    plans,

    totalCustomers,
    activeCustomers,

    totalOrders,
    completedOrderCount,
    pendingOrderCount,

    subscriptionRevenue,
    productRevenue,
    pendingSubscriptionRevenue,
    pendingProductRevenue,
    pendingRevenue,
    grossRevenue,

    totalWithdrawn,
    availableBalance,

    growth,

    currentMonth: {
      customers: currentMonthCustomers,
      activeCustomers: currentMonthActiveCustomers,
      orders: currentMonthOrders,
      revenue: currentMonthRevenue,
    },

    previousMonth: {
      customers: previousMonthCustomers,
      activeCustomers: previousMonthActiveCustomers,
      orders: previousMonthOrders,
      revenue: previousMonthRevenue,
    },

    teamMembers,
    transactions,
    activities,
  };
};

export default getDashboardData;