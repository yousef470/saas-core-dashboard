import {
  ShoppingBag,
  CheckCircle2,
  Clock3,
  XCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

export function OrderStat({ icon: Icon, label, value }) {
  return (
    <div
      className="min-w-0 rounded-2xl p-4 sm:p-5"
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.035)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--primary-color) 9%, transparent)",
            color: "var(--primary-color)",
          }}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p
            className="truncate text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            {label}
          </p>

          <p
            className="mt-0.5 break-words text-lg font-bold"
            style={{ color: "var(--text-main)" }}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TableHeader({ children, align = "start" }) {
  return (
    <th
      className={`px-6 py-4 text-xs font-semibold ${
        align === "end" ? "text-end" : "text-start"
      }`}
      style={{ color: "var(--text-muted)" }}
    >
      {children}
    </th>
  );
}

export function EmptyState({ isArabic }) {
  return (
    <div className="px-6 py-16 text-center sm:py-20">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--primary-color) 9%, transparent)",
          color: "var(--primary-color)",
        }}
      >
        <ShoppingBag size={30} />
      </div>

      <h2
        className="mt-5 text-xl font-bold"
        style={{ color: "var(--text-main)" }}
      >
        {isArabic ? "لا توجد طلبات حتى الآن" : "No orders yet"}
      </h2>

      <p
        className="mx-auto mt-2 max-w-md text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        {isArabic
          ? "عند إتمام عملية شراء، ستظهر تفاصيل الطلب هنا."
          : "Your purchases will appear here."}
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        {isArabic ? "تصفح الخطط" : "Browse Plans"}
      </Link>
    </div>
  );
}

export function DetailItem({ label, value }) {
  return (
    <div
      className="min-w-0 rounded-xl px-4 py-3"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--bg-main) 55%, transparent)",
      }}
    >
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
        {label}
      </p>

      <p
        className="mt-1 break-all text-sm font-semibold"
        style={{ color: "var(--text-main)" }}
      >
        {value}
      </p>
    </div>
  );
}

export function AmountRow({
  label,
  value,
  muted = false,
  strong = false,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span
        className={strong ? "text-sm font-bold" : "text-sm"}
        style={{
          color: muted ? "var(--text-muted)" : "var(--text-main)",
        }}
      >
        {label}
      </span>

      <span
        className={
          strong ? "text-base font-bold" : "text-sm font-semibold"
        }
        style={{
          color: strong ? "var(--primary-color)" : "var(--text-main)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function TimelineItem({ item, isLast }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: item.cancelled
              ? "color-mix(in srgb, #ef4444 10%, transparent)"
              : item.completed
                ? "color-mix(in srgb, var(--primary-color) 12%, transparent)"
                : "color-mix(in srgb, var(--text-muted) 8%, transparent)",
            color: item.cancelled
              ? "#ef4444"
              : item.completed
                ? "var(--primary-color)"
                : "var(--text-muted)",
          }}
        >
          {item.cancelled ? (
            <XCircle size={16} />
          ) : item.completed ? (
            <CheckCircle2 size={16} />
          ) : (
            <Clock3 size={16} />
          )}
        </div>

        {!isLast && (
          <div
            className="my-1 min-h-7 w-px"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--text-muted) 14%, transparent)",
            }}
          />
        )}
      </div>

      <div className="min-w-0 pb-5">
        <p className="text-sm font-semibold">{item.title}</p>

        <p
          className="mt-1 break-words text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function StatusBadge({ order, getStatus }) {
  const status = getStatus(order?.status);
  const StatusIcon = status.icon;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
    >
      <StatusIcon size={14} />
      {status.label}
    </span>
  );
}