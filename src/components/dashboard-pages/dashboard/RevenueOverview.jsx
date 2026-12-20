import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function RevenueOverview({ t, revenueData }) {
  return (
    <div
      className="w-full min-w-0 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 backdrop-blur-xl xl:col-span-2 min-h-[320px] sm:min-h-[350px]"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mb-5 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          {t.dashboardPage.revenueOverview}
        </h2>

        <p
          className="text-xs sm:text-sm mt-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          {t.dashboardPage.revenueSubtitle}
        </p>
      </div>

      <div className="w-full min-w-0 h-[260px] sm:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={revenueData}
            margin={{
              top: 5,
              right: 5,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="colorRevenue"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#4f46e5"
                  stopOpacity={0.25}
                />

                <stop
                  offset="95%"
                  stopColor="#4f46e5"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              strokeOpacity={0.08}
              vertical={false}
            />

            <XAxis
              dataKey="chartMonth"
              stroke="#94a3b8"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              minTickGap={12}
            />

            <YAxis
              stroke="#94a3b8"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              width={45}
            />

            <Tooltip
              contentStyle={{
                background: "rgba(15,23,42,.95)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />

            <Area
              type="monotone"
              dataKey="Revenue"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 6,
                fill: "#fff",
                stroke: "#6366f1",
                strokeWidth: 3,
              }}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueOverview;