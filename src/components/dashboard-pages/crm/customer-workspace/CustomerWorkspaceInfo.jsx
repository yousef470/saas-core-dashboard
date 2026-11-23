import {
  Building2,
  CreditCard,
  Mail,
  Phone,
  CheckCircle2,
} from "lucide-react";

export default function CustomerWorkspaceInfo({
  customer,
  customerUser,
  lang,
}) {
  const isArabic = lang === "ar";

  const infoItems = [
    {
      key: "email",
      label: isArabic
        ? "البريد الإلكتروني"
        : "Email",
      value:
        customerUser?.email ||
        customer?.email ||
        "-",
      icon: Mail,
      iconClass:
        "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
    },
    {
      key: "phone",
      label: isArabic
        ? "الهاتف"
        : "Phone",
      value:
        customerUser?.phone ||
        customer?.phone ||
        "-",
      icon: Phone,
      iconClass:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    },
    {
      key: "company",
      label: isArabic
        ? "الشركة"
        : "Company",
      value: customer?.company || "-",
      icon: Building2,
      iconClass:
        "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    },
  ];

  const subscriptionStatus =
    customer?.subscriptionStatus || "-";

  return (
    <section
      className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-4
      "
    >
      {infoItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.key}
            className="
              group
              rounded-2xl
              border border-slate-200
              dark:border-slate-800
              bg-white dark:bg-slate-900
              p-4
              transition-all
              hover:border-slate-300
              dark:hover:border-slate-700
              hover:shadow-sm
            "
          >
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-10 h-10
                  rounded-xl
                  flex items-center justify-center
                  shrink-0
                  ${item.iconClass}
                `}
              >
                <Icon size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  {item.label}
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-slate-800
                    dark:text-slate-100
                    truncate
                  "
                  title={item.value}
                >
                  {item.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Subscription */}
      <div
        className="
          group
          rounded-2xl
          border border-slate-200
          dark:border-slate-800
          bg-white dark:bg-slate-900
          p-4
          transition-all
          hover:border-slate-300
          dark:hover:border-slate-700
          hover:shadow-sm
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              w-10 h-10
              rounded-xl
              bg-amber-50
              dark:bg-amber-500/10
              text-amber-600
              dark:text-amber-400
              flex items-center justify-center
              shrink-0
            "
          >
            <CreditCard size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {isArabic
                ? "حالة الاشتراك"
                : "Subscription"}
            </p>

            <div className="mt-1">
              {subscriptionStatus !== "-" ? (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    max-w-full
                    px-2
                    py-1
                    rounded-lg
                    bg-emerald-50
                    dark:bg-emerald-500/10
                    text-emerald-600
                    dark:text-emerald-400
                    text-[11px]
                    font-semibold
                  "
                >
                  <CheckCircle2 size={12} />

                  <span className="truncate">
                    {subscriptionStatus}
                  </span>
                </span>
              ) : (
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  -
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}