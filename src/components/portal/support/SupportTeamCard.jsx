import { Crown, MessageCircle } from "lucide-react";

function SupportTeamCard({
  employee,
  isArabic,
  unreadCount,
  isSelected,
  onClick,
}) {
  const isOwner = employee?.isOwner === true;

  const initials = String(
    employee?.name ||
      employee?.email ||
      "U",
  )
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        w-full
        min-w-0
        rounded-2xl
        border
        p-3.5
        text-start
        transition-all
        hover:-translate-y-0.5
        active:scale-[0.99]
        sm:p-4
        ${
          isSelected
            ? "border-indigo-500 ring-2 ring-indigo-500/10"
            : "border-slate-200/80 hover:border-indigo-200 dark:border-slate-800 dark:hover:border-indigo-800"
        }
      `}
      style={{
        background: "var(--bg-card)",
        boxShadow:
          "0 6px 24px rgba(15, 23, 42, 0.035)",
      }}
    >
      <div
        className="
          flex
          min-w-0
          items-start
          justify-between
          gap-2
          sm:gap-3
        "
      >
        <div
          className="
            flex
            min-w-0
            flex-1
            items-center
            gap-2.5
            sm:gap-3
          "
        >
          {employee.avatar ? (
            <img
              src={employee.avatar}
              alt={employee.name || "Support"}
              className="
                h-10
                w-10
                shrink-0
                rounded-full
                border
                border-slate-200
                object-cover
                dark:border-slate-700
                sm:h-11
                sm:w-11
              "
            />
          ) : (
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-slate-100
                text-sm
                font-bold
                text-slate-600
                dark:bg-slate-800
                dark:text-slate-200
                sm:h-11
                sm:w-11
              "
            >
              {initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-1.5">
              <h3
                className="
                  min-w-0
                  truncate
                  text-sm
                  font-bold
                  sm:text-base
                "
                style={{
                  color: "var(--text-main)",
                }}
              >
                {employee.name ||
                  employee.email ||
                  "-"}
              </h3>

              {isOwner && (
                <Crown
                  size={15}
                  className="
                    shrink-0
                    text-amber-500
                  "
                />
              )}
            </div>

            <p
              className="
                mt-0.5
                truncate
                text-[11px]
                text-slate-500
                dark:text-slate-400
                sm:text-xs
              "
              dir="ltr"
            >
              {employee.email || "-"}
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <span
            className="
              flex
              h-6
              min-w-6
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-indigo-600
              px-1.5
              text-xs
              font-bold
              text-white
            "
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>

      <div
        className="
          mt-3
          flex
          min-w-0
          items-center
          justify-between
          gap-2
          border-t
          border-slate-100
          pt-3
          dark:border-slate-800
          sm:mt-4
          sm:pt-3
        "
      >
        <span
          className={`
            inline-flex
            min-w-0
            items-center
            gap-1.5
            text-[10px]
            font-semibold
            sm:text-[11px]
            ${
              isOwner
                ? "text-amber-600 dark:text-amber-400"
                : "text-emerald-600 dark:text-emerald-400"
            }
          `}
        >
          <span
            className={`
              h-1.5
              w-1.5
              shrink-0
              rounded-full
              ${
                isOwner
                  ? "bg-amber-500"
                  : "bg-emerald-500"
              }
            `}
          />

          <span className="truncate">
            {isOwner
              ? isArabic
                ? "المالك"
                : "Owner"
              : employee.isPrimary
                ? isArabic
                  ? "مسؤول الدعم الأساسي"
                  : "Primary Support"
                : isArabic
                  ? "عضو فريق الدعم"
                  : "Support Member"}
          </span>
        </span>

        <span
          className="
            inline-flex
            shrink-0
            items-center
            gap-1
            text-[11px]
            font-semibold
            opacity-80
            transition-all
            group-hover:gap-1.5
            group-hover:opacity-100
            sm:text-xs
          "
          style={{
            color: "var(--primary-color)",
          }}
        >
          <MessageCircle size={14} />

          {isArabic ? "فتح" : "Open"}
        </span>
      </div>
    </button>
  );
}

export default SupportTeamCard;