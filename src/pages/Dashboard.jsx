import { motion } from "framer-motion";
import { DollarSign, Users, TrendingUp } from "lucide-react";

import {
  getRevenueStats,
  getRevenueChartData,
} from "../services/crmService";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";

import { getDashboardData } from "../services/dashboardService";
import { getBusinessGoals } from "../services/settingsService";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

import DashboardHeader from "../components/dashboard-pages/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard-pages/dashboard/DashboardStats";
import RevenueOverview from "../components/dashboard-pages/dashboard/RevenueOverview";
import SubscriptionPlans from "../components/dashboard-pages/dashboard/SubscriptionPlans";
import TeamMembers from "../components/dashboard-pages/dashboard/TeamMembers";
import ActivityTimeline from "../components/dashboard-pages/dashboard/ActivityTimeline";
import DashboardGoals from "../components/dashboard-pages/dashboard/DashboardGoals";
import RecentTransactions from "../components/dashboard-pages/dashboard/RecentTransactions";

function Dashboard() {
  const { user, isGuest } = useAuth();
  const { lang, t } = useTheme();

  // Only Guest Admin should use the mock admin dataset.
  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  // -----------------------------------------------
  // Dashboard Data
  // -----------------------------------------------

  const dashboardData = getDashboardData(isGuestAdmin);

  const orders = dashboardData.orders || [];

  const totalCustomers = dashboardData.totalCustomers;
  const activeCustomers = dashboardData.activeCustomers;

  // -----------------------------------------------
  // Revenue
  // -----------------------------------------------

  const totalRevenue = isGuestAdmin
    ? dashboardData.customers
        .filter(
          (customer) =>
            String(customer?.status || "").toLowerCase() === "active",
        )
        .reduce(
          (sum, customer) =>
            sum + (Number(customer?.revenue) || 0),
          0,
        )
    : getRevenueStats().totalRevenue;

  // -----------------------------------------------
  // Business Goals
  // -----------------------------------------------

  const goals = isGuestAdmin
    ? mockAdminDashboardData.businessGoals
    : getBusinessGoals();

  // -----------------------------------------------
  // Total Sales
  // -----------------------------------------------

  const totalSales = orders
    .filter((order) => order.status === "Completed")
    .reduce((sum, order) => {
      const totalStr =
        order.total !== undefined && order.total !== null
          ? String(order.total)
          : "0";

      return sum + (Number(totalStr.replace("$", "")) || 0);
    }, 0);

  const salesGoal = Math.min(
    Math.round((totalSales / goals.sales) * 100),
    100,
  );

  const subscriptionGoal = Math.min(
    Math.round((totalRevenue / goals.subscriptions) * 100),
    100,
  );

  const customerGoal = Math.min(
    Math.round((totalCustomers / goals.customers) * 100),
    100,
  );

  const totalOrders = orders.length;

  const ordersGoal = Math.min(
    Math.round((totalOrders / goals.orders) * 100),
    100,
  );

  // -----------------------------------------------
  // Growth Formatting
  // -----------------------------------------------

  const formatGrowth = (value, previousValue) => {
    const numericValue = Number(value) || 0;

    if (Number(previousValue) === 0 && numericValue > 0) {
      return "New";
    }

    if (Number(previousValue) === 0 && numericValue === 0) {
      return "—";
    }

    return `${numericValue >= 0 ? "+" : ""}${numericValue.toFixed(1)}%`;
  };

  // -----------------------------------------------
  // Statistics
  // -----------------------------------------------

  const stats = [
    {
      id: "customers",
      title: t.dashboardPage.customers,
      value: dashboardData.totalCustomers,
      change: formatGrowth(
        dashboardData.growth.customers,
        dashboardData.previousMonth.customers,
      ),
      isPositive: dashboardData.growth.customers >= 0,
      icon: <Users size={20} />,
      iconColor:
        "text-slate-600 dark:text-slate-300 bg-slate-200/40 dark:bg-slate-700/30",
    },

    {
      id: "active-customers",
      title: t.dashboardPage.activeCustomers,
      value: dashboardData.activeCustomers,
      change: formatGrowth(
        dashboardData.growth.activeCustomers,
        dashboardData.previousMonth.activeCustomers,
      ),
      isPositive: dashboardData.growth.activeCustomers >= 0,
      icon: <TrendingUp size={20} />,
      iconColor: "text-emerald-500 bg-emerald-500/10",
    },

    {
      id: "revenue",
      title: t.dashboardPage.revenue,
      value: `$${dashboardData.grossRevenue.toLocaleString()}`,
      change: formatGrowth(
        dashboardData.growth.revenue,
        dashboardData.previousMonth.revenue,
      ),
      isPositive: dashboardData.growth.revenue >= 0,
      icon: <DollarSign size={20} />,
      iconColor: "text-amber-500 bg-amber-500/10",
    },

    {
      id: "orders",
      title: t.dashboardPage.Orders,
      value: dashboardData.totalOrders,
      change: formatGrowth(
        dashboardData.growth.orders,
        dashboardData.previousMonth.orders,
      ),
      isPositive: dashboardData.growth.orders >= 0,
      icon: <TrendingUp size={20} />,
      iconColor: "text-cyan-500 bg-cyan-500/10",
    },

    {
      id: "available-balance",
      title: t.dashboardPage.availablebalance,
      value: `$${dashboardData.availableBalance.toLocaleString()}`,
      change: null,
      isPositive: true,
      icon: <DollarSign size={20} />,
      iconColor: "text-indigo-500 bg-indigo-500/10",
    },
  ];

  // -----------------------------------------------
  // Revenue Chart
  // -----------------------------------------------

  const getGuestRevenueChartData = () => {
    const months = [];

    for (let i = 11; i >= 0; i--) {
      const date = new Date();

      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const year = date.getFullYear();
      const month = date.getMonth();

      const revenue = dashboardData.customers
        .filter((customer) => {
          if (
            String(customer?.status || "").toLowerCase() !== "active"
          ) {
            return false;
          }

          if (!customer.createdAt) return false;

          const customerDate = new Date(customer.createdAt);

          return (
            customerDate.getFullYear() === year &&
            customerDate.getMonth() === month
          );
        })
        .reduce(
          (sum, customer) =>
            sum + (Number(customer.revenue) || 0),
          0,
        );

      months.push({
        chartMonth: date.toLocaleString(
          lang === "ar" ? "ar-EG" : "en-US",
          { month: "short" },
        ),
        Revenue: revenue,
      });
    }

    return months;
  };

  const revenueData = isGuestAdmin
    ? getGuestRevenueChartData()
    : getRevenueChartData();

  // -----------------------------------------------
  // Subscription Plans
  // -----------------------------------------------

  const getLocalizedPlanName = (name) => {
    if (typeof name === "object" && name !== null) {
      return name[lang] || name.en || name.ar || "";
    }

    return name || "";
  };

  const tierData = dashboardData.plans.map((plan, index) => ({
    id: plan.id,

    name: getLocalizedPlanName(plan.name),

    value: dashboardData.customers.filter((customer) => {
      const customerPlan = customer?.planId || customer?.plan;

      return (
        String(customerPlan || "").toLowerCase() ===
        String(plan.id || "").toLowerCase()
      );
    }).length,

    color: [
      "#4f46e5",
      "#06b6d4",
      "#8b5cf6",
      "#10b981",
      "#f59e0b",
      "#ef4444",
    ][index % 6],
  }));

  // -----------------------------------------------
  // Team Members
  // -----------------------------------------------

  const teamMembers = dashboardData.users
    .filter(
      (teamMember) =>
        teamMember.accountType === "employee" &&
        String(teamMember.role || "").toLowerCase() !== "owner",
    )
    .slice(0, 5)
    .map((teamMember) => ({
      name: teamMember.name,
      role: teamMember.role,
      status: teamMember.status,
      image:
        teamMember.avatar ||
        teamMember.profileImage ||
        teamMember.image ||
        teamMember.photoURL ||
        null,
    }));

  // -----------------------------------------------
  // Activity Time Formatting
  // -----------------------------------------------

  const formatTime = (date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();

    const mins = Math.floor(diff / 60000);

    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;

    const hours = Math.floor(mins / 60);

    if (hours < 24) return `${hours} h ago`;

    const days = Math.floor(hours / 24);

    return `${days} d ago`;
  };

  // -----------------------------------------------
  // Render
  // -----------------------------------------------

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-screen overflow-hidden space-y-6 sm:space-y-8 px-1"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-indigo-600/10 blur-[100px] sm:blur-[140px]" />

      <div className="absolute bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-600/5 blur-[100px] sm:blur-[140px]" />

      <div className="relative z-10 space-y-6 sm:space-y-8">

        {/* =========================================
            HERO SECTION
        ========================================= */}

        <DashboardHeader
          user={user}
          lang={lang}
          totalCustomers={totalCustomers}
          activeCustomers={activeCustomers}
        />

        {/* =========================================
            STATS CARDS
        ========================================= */}

        <DashboardStats stats={stats} />

        {/* =========================================
            CHARTS SECTION
        ========================================= */}

        <div className="grid gap-6 grid-cols-1 xl:grid-cols-3">

          <RevenueOverview
            t={t}
            revenueData={revenueData}
          />

          <SubscriptionPlans
            t={t}
            totalCustomers={totalCustomers}
            tierData={tierData}
          />

        </div>

        {/* =========================================
            TEAM & ACTIVITY
        ========================================= */}

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">

          <TeamMembers
            t={t}
            teamMembers={teamMembers}
          />

          <ActivityTimeline
            t={t}
            activities={dashboardData.activities}
            formatTime={formatTime}
          />

        </div>

        {/* =========================================
            GOALS & TRANSACTIONS
        ========================================= */}

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">

          <DashboardGoals
            t={t}
            totalCustomers={totalCustomers}
            totalRevenue={totalRevenue}
            totalOrders={totalOrders}
            totalSales={totalSales}
            goals={goals}
            customerGoal={customerGoal}
            subscriptionGoal={subscriptionGoal}
            ordersGoal={ordersGoal}
            salesGoal={salesGoal}
          />

          <RecentTransactions
            t={t}
            lang={lang}
            transactions={dashboardData.transactions}
          />

        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;