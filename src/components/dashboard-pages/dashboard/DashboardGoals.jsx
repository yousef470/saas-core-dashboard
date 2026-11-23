import { TrendingUp } from "lucide-react";

const GoalBar = ({ title, current, target, percent, color }) => (
  <div>
    <div className="flex justify-between items-center mb-1">
      <div>
        <p className="text-sm font-medium">{title}</p>

        <p className="text-xs text-slate-500">
          {current} / {target}
        </p>
      </div>

      <span className="text-sm font-bold">{percent}%</span>
    </div>

    <div
      className="w-full h-2 rounded-full overflow-hidden"
      style={{
        background: "var(--bg-main)",
      }}
    >
      <div
        className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-500`}
        style={{
          width: `${percent}%`,
        }}
      />
    </div>
  </div>
);

function DashboardGoals({
  t,
  totalCustomers,
  totalRevenue,
  totalOrders,
  totalSales,
  goals,
  customerGoal,
  subscriptionGoal,
  ordersGoal,
  salesGoal,
}) {
  return (
    <div
      className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl border backdrop-blur-xl"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {t.dashboardPage.goals}
          </h2>

          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--text-muted)" }}
          >
            {t.dashboardPage.goalsSubtitle}
          </p>
        </div>

        <TrendingUp className="text-indigo-400 w-5 h-5" />
      </div>

      <div className="space-y-5">
        <div className="space-y-6">
          {/* Customers */}
          <GoalBar
            title={t.dashboardPage.customersGoal}
            current={totalCustomers}
            target={goals.customers}
            percent={customerGoal}
            color="from-emerald-500 to-green-400"
          />

          {/* Subscriptions */}
          <GoalBar
            title={t.dashboardPage.subscriptionsGoal}
            current={`$${totalRevenue}`}
            target={`$${goals.subscriptions}`}
            percent={subscriptionGoal}
            color="from-indigo-500 to-cyan-500"
          />

          {/* Orders */}
          <GoalBar
            title={t.dashboardPage.ordersGoal}
            current={totalOrders}
            target={goals.orders}
            percent={ordersGoal}
            color="from-amber-500 to-orange-400"
          />

          {/* Product Sales */}
          <GoalBar
            title={t.dashboardPage.productSalesGoal}
            current={`$${totalSales}`}
            target={`$${goals.sales}`}
            percent={salesGoal}
            color="from-purple-500 to-pink-500"
          />
        </div>
      </div>
    </div>
  );
}

export default DashboardGoals;