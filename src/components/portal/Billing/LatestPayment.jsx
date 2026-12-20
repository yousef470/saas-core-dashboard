import {
  Package,
  CheckCircle2,
} from "lucide-react";

export default function LatestPayment({
  latestPayment,
  isArabic,
  formatDate,
}) {
  if (!latestPayment) return null;

  const isProduct = latestPayment.type === "product";

  return (
    <section
      className="
        relative
        min-w-0
        overflow-hidden
        rounded-2xl
        sm:rounded-3xl
      "
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 8px 30px rgba(15, 23, 42, 0.05)",
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{
          background: "linear-gradient(90deg, #10b981, #34d399)",
        }}
      />

      <div className="p-4 sm:p-7">
        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          {/* PAYMENT INFO */}

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-2xl
                sm:h-13
                sm:w-13
              "
              style={{
                backgroundColor:
                  "color-mix(in srgb, #10b981 10%, transparent)",
                color: "#059669",
              }}
            >
              {isProduct ? (
                <Package size={22} />
              ) : (
                <CheckCircle2 size={22} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className="text-[11px] font-semibold uppercase tracking-wider sm:text-xs"
                  style={{
                    color: "var(--text-muted)",
                  }}
                >
                  {isArabic ? "آخر دفعة" : "Latest Payment"}
                </p>

                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 sm:text-[11px]">
                  {isArabic ? "مكتملة" : "Completed"}
                </span>
              </div>

              <h2
                className="mt-1 truncate text-base font-bold sm:text-xl"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {isProduct
                  ? latestPayment.productName || "-"
                  : latestPayment.plan || "-"}
              </h2>

              <p
                className="mt-1 text-xs"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {formatDate(
                  latestPayment.createdAt ||
                    latestPayment.date ||
                    latestPayment.soldAt
                )}
              </p>
            </div>
          </div>

          {/* AMOUNT */}

          <div
            className={`
              border-t
              border-dashed
              pt-4
              sm:border-0
              sm:pt-0
              ${
                isArabic
                  ? "text-right sm:text-left"
                  : "text-left sm:text-right"
              }
            `}
            style={{
              borderColor: "var(--border-color)",
            }}
          >
            <p
              className="text-2xl font-bold sm:text-3xl"
              style={{
                color: "var(--text-main)",
              }}
            >
              ${Number(latestPayment.total || 0).toFixed(2)}
            </p>

            <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 sm:text-sm">
              {isArabic
                ? "تم الدفع بنجاح"
                : "Payment completed"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}