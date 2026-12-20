import {
  Receipt,
  CheckCircle2,
  Clock3,
  XCircle,
} from "lucide-react";

export function BillingStat({ title, value, icon }) {
  return (
    <div
      className="
        min-w-0
        rounded-2xl
        px-4
        py-4
        sm:px-5
        sm:py-5
      "
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            sm:h-11
            sm:w-11
          "
          style={{
            background:
              "color-mix(in srgb, var(--primary-color) 9%, transparent)",
            color: "var(--primary-color)",
          }}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className="text-xs leading-5"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {title}
          </p>

          <p
            className="mt-1 break-words text-base font-semibold sm:text-lg"
            style={{
              color: "var(--text-main)",
            }}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TableHeader({ children }) {
  return (
    <th
      className="
        whitespace-nowrap
        px-4
        py-4
        text-start
        text-xs
        font-semibold
        uppercase
        tracking-wider
        lg:px-5
      "
      style={{
        color: "var(--text-muted)",
      }}
    >
      {children}
    </th>
  );
}

export function StatusBadge({ status, isArabic }) {
  const normalizedStatus = String(status || "").toLowerCase();

  if (normalizedStatus === "completed") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 sm:text-xs">
        <CheckCircle2 size={14} />

        {isArabic ? "مكتمل" : "Completed"}
      </span>
    );
  }

  if (normalizedStatus === "pending") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 sm:text-xs">
        <Clock3 size={14} />

        {isArabic ? "معلق" : "Pending"}
      </span>
    );
  }

  if (normalizedStatus === "cancelled") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400 sm:text-xs">
        <XCircle size={14} />

        {isArabic ? "ملغي" : "Cancelled"}
      </span>
    );
  }

  return (
    <span
      className="
        inline-flex
        max-w-full
        rounded-lg
        px-2.5
        py-1
        text-xs
        font-semibold
      "
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--text-muted) 10%, transparent)",
        color: "var(--text-muted)",
      }}
    >
      {status || "-"}
    </span>
  );
}

export function EmptyBilling({ isArabic }) {
  return (
    <div
      className="
        rounded-2xl
        px-4
        py-12
        text-center
        sm:px-6
        sm:py-14
      "
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      <div
        className="
          mx-auto
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
        "
        style={{
          background:
            "color-mix(in srgb, var(--primary-color) 9%, transparent)",
          color: "var(--primary-color)",
        }}
      >
        <Receipt size={25} />
      </div>

      <h2
        className="mt-5 text-base font-semibold sm:text-lg"
        style={{
          color: "var(--text-main)",
        }}
      >
        {isArabic
          ? "لا توجد مدفوعات حتى الآن"
          : "No payments yet"}
      </h2>

      <p
        className="mx-auto mt-2 max-w-md text-xs leading-6 sm:text-sm"
        style={{
          color: "var(--text-muted)",
        }}
      >
        {isArabic
          ? "ستظهر هنا عمليات الدفع والفواتير الخاصة باشتراكاتك ومشترياتك."
          : "Your subscription payments and product purchases will appear here."}
      </p>
    </div>
  );
}