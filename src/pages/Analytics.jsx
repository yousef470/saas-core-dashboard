import { useState, useMemo, useEffect, useCallback } from "react";
import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";
import getAnalyticsData from "../services/analyticsService";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DollarSign,
  Users,
  Activity,
  Building2,
  TrendingUp,
  BarChart3,
  Gauge,
  Crown,
  Clock3,
  XCircle,
  Filter,
  Sparkles,
} from "lucide-react";

function SalesAnalytics() {
  const { lang, t } = useTheme();
  const { user, isGuest } = useAuth();

  const isGuestAdmin =
    isGuest && user?.accountType === "owner" && user?.isDemo === true;

  // ==================================================
  // ANALYTICS DATA
  // ==================================================

  const [analytics, setAnalytics] = useState(() =>
    getAnalyticsData(isGuestAdmin),
  );

  const refreshAnalytics = useCallback(() => {
    if (!isGuestAdmin) {
      setAnalytics(getAnalyticsData(false));
    }
  }, [isGuestAdmin]);

  useEffect(() => {
    const handleCRMUpdate = () => refreshAnalytics();
    const handlePricingUpdate = () => refreshAnalytics();
    const handleOrdersUpdate = () => refreshAnalytics();
    const handleWindowFocus = () => refreshAnalytics();

    window.addEventListener("crm:customers-updated", handleCRMUpdate);
    window.addEventListener("pricing-updated", handlePricingUpdate);
    window.addEventListener("orders-updated", handleOrdersUpdate);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      window.removeEventListener("crm:customers-updated", handleCRMUpdate);
      window.removeEventListener("pricing-updated", handlePricingUpdate);
      window.removeEventListener("orders-updated", handleOrdersUpdate);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [refreshAnalytics]);

  const {
    customers: customerStats,
    revenue: revenueStats,
    plans: planStats,
    revenueByMonth,
    customerStatus,
    raw,
  } = analytics;

  // ==================================================
  // FILTERS
  // ==================================================

  const customers = useMemo(() => raw?.customers || [], [raw?.customers]);

  const [filterPlan, setFilterPlan] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesPlan =
        filterPlan === "all" ||
        String(customer.planId || customer.plan || "").toLowerCase() ===
          String(filterPlan).toLowerCase();

      const matchesStatus =
        filterStatus === "all" ||
        String(customer.status || "").toLowerCase() ===
          String(filterStatus).toLowerCase();

      return matchesPlan && matchesStatus;
    });
  }, [customers, filterPlan, filterStatus]);

  // ==================================================
  // CALCULATIONS
  // ==================================================

  const totalRevenue = revenueStats.total;
  const totalCustomers = customerStats.total;
  const activeCustomers = customerStats.active;
  const avgRevenue = revenueStats.averageOrderValue;
  const revenueGrowth = revenueStats.growth;

  const activePlans = planStats.filter((plan) => plan.customers > 0).length;

  // ==================================================
  // PERFORMANCE CARDS
  // ==================================================

  const performanceCards = [
    {
      title: t.salesAnalyticsPage.totalRevenue,
      value: `$${totalRevenue.toLocaleString()}`,
      icon: <DollarSign size={20} className="text-emerald-400" />,
      borderAccent: "group-hover:border-emerald-500/30",
      bgGradient: "from-emerald-500/10 via-emerald-500/5 to-transparent",
    },
    {
      title: t.salesAnalyticsPage.customers,
      value: totalCustomers.toLocaleString(),
      icon: <Users size={20} className="text-blue-400" />,
      borderAccent: "group-hover:border-blue-500/30",
      bgGradient: "from-blue-500/10 via-blue-500/5 to-transparent",
    },
    {
      title: t.salesAnalyticsPage.activeUsers,
      value: activeCustomers.toLocaleString(),
      icon: <Activity size={20} className="text-indigo-400" />,
      borderAccent: "group-hover:border-indigo-500/30",
      bgGradient: "from-indigo-500/10 via-indigo-500/5 to-transparent",
    },
    {
      title: t.salesAnalyticsPage.activePlans,
      value: activePlans,
      icon: <Building2 size={20} className="text-violet-400" />,
      borderAccent: "group-hover:border-violet-500/30",
      bgGradient: "from-violet-500/10 via-violet-500/5 to-transparent",
    },
    {
      title: t.salesAnalyticsPage.avgRevenue,
      value: `$${avgRevenue.toLocaleString()}`,
      icon: <TrendingUp size={20} className="text-cyan-400" />,
      borderAccent: "group-hover:border-cyan-500/30",
      bgGradient: "from-cyan-500/10 via-cyan-500/5 to-transparent",
    },
    {
      title: t.salesAnalyticsPage.growth,
      value: `${revenueGrowth}%`,
      icon: <BarChart3 size={20} className="text-amber-400" />,
      borderAccent: "group-hover:border-amber-500/30",
      bgGradient: "from-amber-500/10 via-amber-500/5 to-transparent",
    },
  ];

  // ==================================================
  // CHART DATA
  // ==================================================

  const revenueData = planStats.map((plan) => ({
    name:
      typeof plan.name === "object"
        ? plan.name?.[lang] || plan.name?.en || plan.name?.ar || plan.id
        : plan.name || plan.id,
    revenue: plan.revenue,
  }));

  const chartCustomerStatusData = customerStatus.map((item) => ({
    ...item,
    name:
      item.name === "Active"
        ? t.salesAnalyticsPage.active
        : item.name === "Pending"
          ? t.salesAnalyticsPage.pending
          : t.salesAnalyticsPage.canceled,
  }));

  const topPlans = useMemo(() => {
    return [...planStats]
      .sort((a, b) => b.revenue - a.revenue)
      .map((plan) => ({
        ...plan,
        displayName:
          typeof plan.name === "object"
            ? plan.name?.[lang] || plan.name?.en || plan.name?.ar || plan.id
            : plan.name || plan.id,
        share: totalRevenue > 0 ? (plan.revenue / totalRevenue) * 100 : 0,
      }));
  }, [planStats, totalRevenue, lang]);

  const monthlyRevenueData = revenueByMonth.map((item) => ({
    month: item.month,
    revenue: Number(item.revenue) || 0,
  }));

  const pieData = planStats
    .filter((plan) => plan.customers > 0)
    .map((plan) => ({
      name:
        typeof plan.name === "object"
          ? plan.name?.[lang] || plan.name?.en || plan.name?.ar || plan.id
          : plan.name || plan.id,
      value: plan.customers,
    }));

  const bestPlan = topPlans.length > 0 ? topPlans[0] : null;

  const totalUsersByPlan = pieData.reduce((sum, item) => sum + item.value, 0);

  const activeRate = customerStats.activeRate;

  const totalPending = filteredCustomers.filter(
    (customer) => String(customer.status || "").toLowerCase() === "pending",
  ).length;

  const totalCanceled = filteredCustomers.filter((customer) =>
    ["canceled", "cancelled"].includes(
      String(customer.status || "").toLowerCase(),
    ),
  ).length;

  // ==================================================
  // INSIGHTS
  // ==================================================

  const insights = [
    {
      title: t.salesAnalyticsPage.activeRate,
      value: `${activeRate}%`,
      icon: <Gauge size={18} />,
      color: "text-emerald-500 dark:text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: t.salesAnalyticsPage.bestPlan,
      value: bestPlan?.displayName || "-",
      icon: <Crown size={18} />,
      color: "text-indigo-500 dark:text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      title: t.salesAnalyticsPage.pendingUsers,
      value: totalPending,
      icon: <Clock3 size={18} />,
      color: "text-amber-500 dark:text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: t.salesAnalyticsPage.canceledUsers,
      value: totalCanceled,
      icon: <XCircle size={18} />,
      color: "text-rose-500 dark:text-rose-400",
      bg: "bg-rose-500/10",
    },
  ];

  // ==================================================
  // EMPTY STATE
  // ==================================================

  const hasAnalyticsData = customers.length > 0 || raw?.orders?.length > 0;

  if (!hasAnalyticsData) {
    return (
      <div className="w-full min-w-0 flex flex-col items-center justify-center py-20 sm:py-32 px-4 text-center backdrop-blur-xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold mb-2 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          {t.salesAnalyticsPage.noData}
        </h2>

        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm">
          {t.salesAnalyticsPage.noDataSubtitle}
        </p>
      </div>
    );
  }

  // ==================================================
  // CHART STYLING
  // ==================================================

  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  const chartGrid = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)";

  const chartText = isDark ? "#94a3b8" : "#64748b";

  const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#ec4899", "#10b981"];

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8 animate-fade-in pb-8 sm:pb-12 text-slate-900 dark:text-slate-100 max-w-[1600px] mx-auto">
      {/* Page Header */}

      <div className="min-w-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <div className="min-w-0">
          <div className="inline-flex max-w-full items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles size={14} className="shrink-0" />
            <span className="truncate">Analytics Dashboard</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight break-words bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
            {t.salesAnalyticsPage.title}
          </h1>

          <p className="text-xs sm:text-sm mt-1 text-slate-500 dark:text-slate-400 break-words">
            {t.salesAnalyticsPage.subtitle}
          </p>
        </div>

        {/* Filters */}

        <div className="w-full lg:w-auto min-w-0 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider sm:mr-1">
            <Filter size={14} className="shrink-0" />
            <span>Filters:</span>
          </div>

          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[150px] min-w-0 px-4 py-2.5 rounded-xl sm:rounded-2xl border bg-white dark:bg-slate-900/90 text-sm font-medium text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all cursor-pointer"
          >
            <option value="all">{t.salesAnalyticsPage.allPlans}</option>

            {planStats.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {typeof plan.name === "object"
                  ? plan.name?.[lang] || plan.name?.en || plan.id
                  : plan.name || plan.id}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full sm:w-auto sm:min-w-[150px] min-w-0 px-4 py-2.5 rounded-xl sm:rounded-2xl border bg-white dark:bg-slate-900/90 text-sm font-medium text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all cursor-pointer"
          >
            <option value="all">{t.salesAnalyticsPage.allStatus}</option>
            <option value="active">{t.salesAnalyticsPage.active}</option>
            <option value="pending">{t.salesAnalyticsPage.pending}</option>
            <option value="canceled">{t.salesAnalyticsPage.canceled}</option>
          </select>
        </div>
      </div>

      {/* Performance Overview */}

      <div className="min-w-0 space-y-3 sm:space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200 px-1">
          {t.salesAnalyticsPage.performanceOverview}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {performanceCards.map((card, idx) => (
            <div
              key={idx}
              className={`relative min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-3 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card.borderAccent} group`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <span className="min-w-0 text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider text-slate-400 break-words">
                  {card.title}
                </span>

                <div className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/50 shadow-inner">
                  {card.icon}
                </div>
              </div>

              <div className="relative z-10 mt-3 sm:mt-4 min-w-0">
                <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
                  {card.value}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Revenue */}

      <div className="min-w-0 p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-2">
          <div className="min-w-0">
            <h3 className="font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100">
              {t.salesAnalyticsPage.monthlyRevenue}
            </h3>

            <p className="text-xs text-slate-400">
              {t.salesAnalyticsPage.monthlyRevenueSubtitle}
            </p>
          </div>
        </div>

        <div className="w-full min-w-0 h-60 sm:h-72 lg:h-80 text-[10px] sm:text-xs font-medium">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyRevenueData}
              margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="monthlyRevenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={chartGrid}
              />

              <XAxis
                dataKey="month"
                stroke={chartText}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
                minTickGap={12}
              />

              <YAxis
                stroke={chartText}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
                width={42}
              />

              <Tooltip
                formatter={(value) => [
                  `$${value.toLocaleString()}`,
                  t.salesAnalyticsPage.revenue,
                ]}
                contentStyle={{
                  background: isDark
                    ? "rgba(15, 23, 42, 0.9)"
                    : "rgba(255, 255, 255, 0.9)",
                  borderColor: isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(0,0,0,0.08)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                  fontSize: "12px",
                }}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#monthlyRevenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary Charts */}

      <div className="min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Revenue by Plan */}

        <div className="min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-sm flex flex-col justify-between">
          <div className="mb-4 min-w-0">
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
              {t.salesAnalyticsPage.revenueByPlan}
            </h3>

            <p className="text-xs text-slate-400 mt-0.5">
              {t.salesAnalyticsPage.revenueByPlanSubtitle}
            </p>
          </div>

          <div className="w-full min-w-0 h-60 sm:h-64 text-[10px] sm:text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={chartGrid}
                />

                <XAxis
                  dataKey="name"
                  stroke={chartText}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                  minTickGap={10}
                />

                <YAxis
                  stroke={chartText}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                  width={42}
                />

                <Tooltip
                  contentStyle={{
                    background: isDark
                      ? "rgba(15, 23, 42, 0.9)"
                      : "rgba(255, 255, 255, 0.9)",
                    borderColor: isDark
                      ? "rgba(255,255,255,0.1)"
                      : "rgba(0,0,0,0.08)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "16px",
                    fontSize: "12px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plan Distribution */}

        <div className="min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-sm flex flex-col justify-between">
          <div className="min-w-0">
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
              {t.salesAnalyticsPage.planDistribution}
            </h3>

            <p className="text-xs text-slate-400 mt-0.5">
              {t.salesAnalyticsPage.planDistributionSubtitle}
            </p>
          </div>

          <div className="relative flex justify-center items-center w-full min-w-0 h-60 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Legend
                  iconType="circle"
                  wrapperStyle={{
                    bottom: -5,
                    fontSize: "10px",
                    maxWidth: "100%",
                  }}
                />

                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius="48%"
                  outerRadius="68%"
                  paddingAngle={6}
                  cornerRadius={8}
                  stroke={isDark ? "#0f172a" : "#ffffff"}
                  strokeWidth={3}
                  nameKey="name"
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: isDark
                      ? "rgba(15, 23, 42, 0.9)"
                      : "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "12px",
                    border: "none",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {totalUsersByPlan.toLocaleString()}
              </span>

              <span className="text-[9px] sm:text-[10px] tracking-wider uppercase text-slate-400 font-semibold">
                {t.salesAnalyticsPage.totalUsers}
              </span>
            </div>
          </div>
        </div>

        {/* Customer Status */}

        <div className="min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div className="mb-4 min-w-0">
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
              {t.salesAnalyticsPage.customerStatus}
            </h3>

            <p className="text-xs text-slate-400 mt-0.5">
              {t.salesAnalyticsPage.customerStatusSubtitle}
            </p>
          </div>

          <div className="w-full min-w-0 h-60 sm:h-64 text-[10px] sm:text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartCustomerStatusData}
                margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={chartGrid}
                />

                <XAxis
                  dataKey="name"
                  stroke={chartText}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                  minTickGap={8}
                />

                <YAxis
                  stroke={chartText}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                  width={42}
                />

                <Tooltip
                  contentStyle={{
                    background: isDark
                      ? "rgba(15, 23, 42, 0.9)"
                      : "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "16px",
                    borderColor: "transparent",
                    fontSize: "12px",
                  }}
                />

                <Bar
                  dataKey="value"
                  fill="#06b6d4"
                  radius={[6, 6, 0, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insights Grid */}

      <div className="min-w-0 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {insights.map((item, index) => (
          <div
            key={index}
            className="min-w-0 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
          >
            <div className="flex justify-between items-start gap-2">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide sm:tracking-wider text-slate-400 break-words">
                  {item.title}
                </p>

                <h3
                  className={`text-lg sm:text-2xl font-bold mt-2 tracking-tight break-words ${item.color}`}
                >
                  {item.value}
                </h3>
              </div>

              <div
                className={`h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center ${item.bg} ${item.color}`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top Plans Table */}

      <div className="min-w-0 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 sm:p-6 border-b border-slate-200/60 dark:border-slate-800/60">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
            {t.salesAnalyticsPage.topPlans}
          </h3>

          <p className="text-xs text-slate-400 mt-0.5">
            {t.salesAnalyticsPage.topPlansSubtitle}
          </p>
        </div>

        {/* Desktop Table */}

        <div className="hidden sm:block overflow-x-auto">
          <table
            className={`w-full min-w-[600px] text-sm ${
              lang === "ar" ? "text-right" : "text-left"
            }`}
          >
            <thead>
              <tr className="text-xs text-slate-400 font-semibold border-b border-slate-200/40 dark:border-slate-800/40 bg-slate-500/5">
                <th className="p-4 uppercase tracking-wider">
                  {t.salesAnalyticsPage.plan}
                </th>

                <th className="p-4 uppercase tracking-wider">
                  {t.salesAnalyticsPage.customers}
                </th>

                <th className="p-4 uppercase tracking-wider">
                  {t.salesAnalyticsPage.revenue}
                </th>

                <th className="p-4 uppercase tracking-wider">
                  {t.salesAnalyticsPage.share}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200/40 dark:divide-slate-800/40">
              {topPlans.map((plan, index) => (
                <tr
                  key={index}
                  className="hover:bg-slate-500/5 transition-colors"
                >
                  <td className="p-4 font-medium">
                    <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 inline-flex items-center border border-slate-200/60 dark:border-slate-700/60">
                      {plan.displayName}

                      {index === 0 && (
                        <span
                          className={`${
                            lang === "ar" ? "mr-2" : "ml-2"
                          } px-2 py-0.5 text-[10px] font-extrabold rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20`}
                        >
                          {t.salesAnalyticsPage.leader}
                        </span>
                      )}
                    </span>
                  </td>

                  <td className="p-4 text-slate-600 dark:text-slate-300 font-medium">
                    {plan.customers.toLocaleString()}
                  </td>

                  <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">
                    ${plan.revenue.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-28 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                          style={{
                            width: `${plan.share.toFixed(0)}%`,
                          }}
                        />
                      </div>

                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                        {plan.share.toFixed(0)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}

        <div className="block sm:hidden divide-y divide-slate-200/40 dark:divide-slate-800/40">
          {topPlans.map((plan, index) => (
            <div key={index} className="p-4 space-y-3 text-sm">
              <div className="flex justify-between items-center gap-3">
                <span className="text-xs text-slate-400 font-medium shrink-0">
                  {t.salesAnalyticsPage.plan}
                </span>

                <span className="min-w-0 max-w-[65%] px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60 text-end break-words">
                  {plan.displayName}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <span className="text-xs text-slate-400 font-medium">
                  {t.salesAnalyticsPage.customers}
                </span>

                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {plan.customers.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <span className="text-xs text-slate-400 font-medium">
                  {t.salesAnalyticsPage.revenue}
                </span>

                <span className="font-bold text-indigo-500">
                  ${plan.revenue.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <span className="text-xs text-slate-400 font-medium">
                  {t.salesAnalyticsPage.share}
                </span>

                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500"
                      style={{
                        width: `${plan.share.toFixed(0)}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {plan.share.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SalesAnalytics;