import {
  ArrowLeft,
  ArrowRight,
  Search,
  CheckCircle2,
  Crown,
} from "lucide-react";

function SupportConversationHeader({
  selectedEmployee,
  isArabic,
  showChatSearch,
  onBackToTeam,
  onToggleChatSearch,
}) {
  const isOwner =
    selectedEmployee?.isOwner === true;

  const initials = String(
    selectedEmployee?.name ||
      selectedEmployee?.email ||
      "U",
  )
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) =>
      part.charAt(0),
    )
    .join("")
    .toUpperCase();

  return (
    <div
      className="
        flex
        items-center
        justify-between
        gap-4
      "
    >
      {/* -----------------------------------------------------
       * LEFT / USER INFO
       * ----------------------------------------------------- */}

      <div
        className="
          flex
          min-w-0
          items-center
          gap-3
        "
      >
        <button
          type="button"
          onClick={
            onBackToTeam
          }
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            transition-all
            hover:bg-slate-100
            dark:hover:bg-slate-800
          "
          style={{
            borderColor:
              "var(--border)",
            color:
              "var(--text-muted)",
          }}
          aria-label={
            isArabic
              ? "العودة إلى فريق الدعم"
              : "Back to support team"
          }
          title={
            isArabic
              ? "العودة"
              : "Back"
          }
        >
          {isArabic ? (
            <ArrowRight
              size={17}
            />
          ) : (
            <ArrowLeft
              size={17}
            />
          )}
        </button>

        {/* Avatar */}

        {selectedEmployee?.avatar ? (
          <img
            src={
              selectedEmployee.avatar
            }
            alt={
              selectedEmployee.name ||
              "Support"
            }
            className="
              h-10
              w-10
              shrink-0
              rounded-full
              border
              object-cover
            "
            style={{
              borderColor:
                "var(--border)",
            }}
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
              text-xs
              font-bold
              text-white
            "
            style={{
              background:
                "var(--primary-color)",
            }}
          >
            {initials}
          </div>
        )}

        <div className="min-w-0">
          <div
            className="
              flex
              min-w-0
              items-center
              gap-1.5
            "
          >
            <h2
              className="
                truncate
                text-sm
                font-bold
                sm:text-base
              "
              style={{
                color:
                  "var(--text-main)",
              }}
            >
              {selectedEmployee?.name ||
                selectedEmployee?.email ||
                "-"}
            </h2>

            {isOwner && (
              <Crown
                size={16}
                className="
                  shrink-0
                  text-amber-500
                "
              />
            )}
          </div>

          <div
            className={`
              mt-0.5
              flex
              items-center
              gap-1.5
              text-[11px]
              font-medium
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

            {isOwner
              ? isArabic
                ? "المالك"
                : "Owner"
              : selectedEmployee?.isPrimary
                ? isArabic
                  ? "مسؤول الدعم الأساسي"
                  : "Primary Support"
                : isArabic
                  ? "عضو فريق الدعم"
                  : "Support Member"}
          </div>
        </div>
      </div>

      {/* -----------------------------------------------------
       * RIGHT / ACTIONS
       * ----------------------------------------------------- */}

      <div
        className="
          flex
          shrink-0
          items-center
          gap-2
        "
      >
        <div
          className="
            hidden
            items-center
            gap-1.5
            rounded-full
            px-3
            py-1.5
            text-[11px]
            font-medium
            sm:flex
          "
          style={{
            background:
              "var(--bg-main)",
            color:
              "var(--text-muted)",
          }}
        >
          <CheckCircle2
            size={14}
          />

          {isOwner
            ? isArabic
              ? "محادثة مباشرة مع المالك"
              : "Direct owner conversation"
            : isArabic
              ? "محادثة دعم خاصة"
              : "Private support conversation"}
        </div>

        <button
          type="button"
          data-support-search-trigger="true"
          onMouseDown={(
            event,
          ) => {
            event.preventDefault();
            event.stopPropagation();

            onToggleChatSearch();
          }}
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            border
            transition-all
          "
          style={{
            borderColor:
              showChatSearch
                ? "var(--primary-color)"
                : "var(--border)",
            background:
              showChatSearch
                ? "color-mix(in srgb, var(--primary-color) 10%, transparent)"
                : "transparent",
            color:
              showChatSearch
                ? "var(--primary-color)"
                : "var(--text-muted)",
          }}
          aria-label={
            isArabic
              ? "بحث في المحادثة"
              : "Search conversation"
          }
          title={
            isArabic
              ? "بحث"
              : "Search"
          }
        >
          <Search
            size={17}
          />
        </button>
      </div>
    </div>
  );
}

export default SupportConversationHeader;