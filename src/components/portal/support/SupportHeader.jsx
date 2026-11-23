function SupportHeader({ isArabic }) {
  return (
    <div className="relative mb-2">
      <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none dark:bg-indigo-500/5" />
      
      <p className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
        {isArabic ? "نحن هنا لمساعدتك" : "We're here to help"}
      </p>

      <h1
        className="
          mt-3
          text-3xl
          font-extrabold
          tracking-tight
          sm:text-4xl
        "
        style={{
          color: "var(--text-main)",
        }}
      >
        {isArabic ? "الدعم والمساعدة" : "Support Center"}
      </h1>

      <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
        {isArabic
          ? "إذا كنت بحاجة إلى مساعدة، يمكنك التواصل مباشرة مع فريق الدعم الفني المعين خصيصاً لحسابك."
          : "If you need help, you can connect directly with your assigned dedicated support team."}
      </p>
    </div>
  );
}

export default SupportHeader;