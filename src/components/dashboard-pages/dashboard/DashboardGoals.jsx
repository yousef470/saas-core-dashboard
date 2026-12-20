import { TrendingUp } from "lucide-react";

const GoalBar = ({ title, current, target, percent, color }) => (
  <div className="min-w-0">
    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium break-words">{title}</p>

        <p className="text-xs text-slate-500 break-words mt-0.5">
          {current} / {target}
        </p>
      </div>

      <span className="text-sm font-bold shrink-0">{percent}%</span>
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
      className="w-full min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border backdrop-blur-xl"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-6">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {t.dashboardPage.goals}
          </h2>

          <p
            className="text-xs mt-0.5 leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {t.dashboardPage.goalsSubtitle}
          </p>
        </div>

        <TrendingUp className="text-indigo-400 w-5 h-5 shrink-0 mt-1" />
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