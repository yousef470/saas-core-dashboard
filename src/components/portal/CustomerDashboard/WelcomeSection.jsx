export default function WelcomeSection({ user, isArabic }) {
  return (
    <section
      className="
        relative min-w-0 overflow-hidden
        rounded-[28px]
        bg-gradient-to-r from-indigo-600 to-violet-600
        px-5 py-6
        sm:px-8 sm:py-8
        text-white
        shadow-lg shadow-indigo-500/10
      "
    >
      <div className="absolute -top-24 -end-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-28 start-1/3 h-52 w-52 rounded-full bg-violet-300/10 blur-3xl" />

      <div className="relative min-w-0">
        <p className="mb-2 text-sm font-medium text-white/70">
          {isArabic ? "مرحباً بعودتك" : "Welcome back"}
        </p>

        <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
          {user?.name || (isArabic ? "عميلنا العزيز" : "Welcome")}
        </h1>

        <p className="mt-2 max-w-2xl break-words text-sm leading-relaxed text-white/75 sm:text-base">
          {isArabic
            ? "تابع اشتراكك وطلباتك وخدماتك ومشاريعك من مكان واحد."
            : "Manage your subscription, orders, services and projects from one place."}
        </p>
      </div>
    </section>
  );
}