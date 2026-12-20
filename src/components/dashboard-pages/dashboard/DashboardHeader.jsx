
function DashboardHeader({
  user,
  lang,
  totalCustomers,
  activeCustomers,
}) {
  const isArabic = lang === "ar";

  const isDemoAdmin =
    user?.accountType === "owner" && user?.isDemo === true;

  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 p-4 sm:p-8 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/5 backdrop-blur-xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_40%)]" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
        <div className="min-w-0 w-full">

          {/* Demo Badge */}
          {isDemoAdmin && (
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-100/70 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                {isArabic ? "حساب تجريبي" : "DEMO ACCOUNT"}
              </span>
            </div>
          )}

          <h1 className="text-xl sm:text-3xl md:text-4xl font-black tracking-normal break-words">
            {isArabic
              ? `مرحباً، ${user?.name || "زائر"} 👋`
              : `Welcome back, ${user?.name || "Guest"} 👋`}
          </h1>

          <p className="mt-2 text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            {isArabic
              ? "استكشف لوحة التحكم وتابع بيانات العملاء والإيرادات والطلبات."
              : "Explore your dashboard and monitor customer data, revenue, and orders."}
          </p>

          <div className="mt-4 sm:mt-5 flex gap-2 sm:gap-3 flex-wrap">
            <span className="px-3 py-1.5 rounded-xl bg-slate-200/50 dark:bg-slate-700/40 text-xs sm:text-sm font-medium">
              {totalCustomers}{" "}
              {isArabic ? "عميل" : "Customers"}
            </span>

            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs sm:text-sm font-medium">
              {activeCustomers}{" "}
              {isArabic ? "نشط" : "Active"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHeader;
