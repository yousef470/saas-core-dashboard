function DashboardHeader({
  user,
  lang,
  totalCustomers,
  activeCustomers,
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-5 sm:p-8 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/5 backdrop-blur-xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_40%)]" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-normal">
            {lang === "ar"
              ? `مرحباً، ${user?.name || "زائر"} 👋`
              : `Welcome back, ${user?.name || "Guest"} 👋`}
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            {lang === "ar"
              ? "تابع أداء مشروعك وتحليلات المستخدمين والإيرادات لحظة بلحظة."
              : "Track your revenue, analytics, and customer growth in real-time."}
          </p>

          <div className="mt-4 sm:mt-5 flex gap-2 sm:gap-3 flex-wrap">
            <span className="px-3 py-1.5 rounded-xl bg-slate-200/50 dark:bg-slate-700/40 text-xs sm:text-sm font-medium">
              {totalCustomers} Customers
            </span>

            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs sm:text-sm font-medium">
              {activeCustomers} Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHeader;