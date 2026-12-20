import { ArrowUpRight, ArrowDownRight } from "lucide-react";

function DashboardStats({ stats }) {
  return (
    <div className="w-full max-w-7xl mx-auto grid gap-3 sm:gap-5 grid-cols-2 xl:grid-cols-5">
      {stats.map((stat, index) => (
        <div
          key={stat.id || index}
          className="
            group relative overflow-hidden min-w-0
            min-h-[165px] sm:min-h-[205px]
            p-3 sm:p-6
            rounded-2xl sm:rounded-3xl
            border backdrop-blur-xl
            transition-all duration-300
            hover:-translate-y-1
            hover:border-indigo-500/30
          "
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          {/* Hover Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent_40%)]" />

          <div className="relative z-10 flex flex-col h-full min-w-0">
            {/* Title & Icon */}
            <div className="flex items-start justify-between gap-2 mb-4 sm:mb-5">
              <span className="min-w-0 text-[11px] sm:text-sm text-slate-500 font-semibold leading-relaxed break-words">
                {stat.title}
              </span>

              <div
                className={`p-2 sm:p-2.5 rounded-xl shrink-0 ${stat.iconColor}`}
              >
                {stat.icon}
              </div>
            </div>

            {/* Main Value */}
            <div className="flex-1 flex items-center min-w-0">
              <h3
                dir="auto"
                className="
                  w-full min-w-0
                  text-xl sm:text-[26px] lg:text-[28px]
                  font-black
                  tracking-tight
                  leading-tight
                  break-words
                  tabular-nums
                "
              >
                {stat.value}
              </h3>
            </div>

            {/* Growth Indicator */}
            <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-200/50 dark:border-slate-700/50">
              {stat.change !== null &&
              stat.change !== undefined &&
              stat.change !== "" ? (
                <span
                  className={`
                    inline-flex items-center gap-1
                    text-[10px] sm:text-xs
                    font-bold
                    px-2 sm:px-2.5 py-1.5
                    rounded-full
                    max-w-full
                    ${stat.isPositive
                      ? "text-emerald-500 bg-emerald-500/10"
                      : "text-red-500 bg-red-500/10"
                    }
                  `}
                  dir="auto"
                >
                  {stat.change !== "New" &&
                    stat.change !== "—" &&
                    (stat.isPositive ? (
                      <ArrowUpRight size={14} className="shrink-0" />
                    ) : (
                      <ArrowDownRight size={14} className="shrink-0" />
                    ))}

                  <span className="break-words">{stat.change}</span>
                </span>
              ) : (
                <span className="text-xs text-slate-400">—</span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;