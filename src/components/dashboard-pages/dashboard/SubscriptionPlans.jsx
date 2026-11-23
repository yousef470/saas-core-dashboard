import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function SubscriptionPlans({
  t,
  totalCustomers,
  tierData,
}) {
  return (
    <div
      className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 backdrop-blur-xl min-h-[350px] flex flex-col"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {t.dashboardPage.subscriptionPlans}
        </h2>

        <p
          className="text-xs sm:text-sm mt-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          {t.dashboardPage.subscriptionSubtitle}
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={tierData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={95}
              paddingAngle={4}
              dataKey="value"
            >
              {tierData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.color}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: "16px",
                padding: "10px",
              }}
              labelStyle={{
                color: "#fff",
                fontWeight: 700,
              }}
              itemStyle={{
                color: "#818cf8",
                fontWeight: 600,
              }}
            />

            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-current"
            >
              <tspan className="text-xl sm:text-2xl font-bold">
                {totalCustomers}
              </tspan>

              <tspan
                x="50%"
                dy="20"
                className="text-[10px] sm:text-xs fill-slate-400 font-medium"
              >
                {t.dashboardPage.subscriptions}
              </tspan>
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-around items-center mt-5 border-t border-slate-200 dark:border-slate-800 pt-5">
        {tierData.map((tier, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: tier.color }}
              />

              <span className="truncate">
                {tier.name}
              </span>
            </div>

            <div className="font-bold text-lg sm:text-sm mt-0.5">
              {tier.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubscriptionPlans;