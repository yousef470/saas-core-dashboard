import {
  CreditCard,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

function RecentTransactions({ t, transactions }) {
  const formatDateTime = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleString(
      t?.lang === "ar" ? "ar-EG" : "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      },
    );
  };

  const getTransactionType = (item) => {
    if (item.type === "withdrawal") {
      return t.dashboardPage.withdrawal || "Withdrawal";
    }

    return t.dashboardPage.subscriptionPayment || "Payment";
  };

  const getStatusLabel = (status) => {
    if (status === "Completed") {
      return t.dashboardPage.completed || "Completed";
    }

    if (status === "Pending") {
      return t.dashboardPage.pending || "Pending";
    }

    if (status === "Canceled") {
      return t.dashboardPage.canceled || "Canceled";
    }

    return status || "";
  };

  return (
    <div
      className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl border backdrop-blur-xl"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
    >
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-5">
        {t.dashboardPage.recentPayments}
      </h2>

      <div className="space-y-2.5 max-h-[280px] overflow-y-auto overflow-x-hidden pr-0.5 hide-scrollbar">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 mb-3">
              <CreditCard size={20} />
            </div>

            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {t.dashboardPage.noRecentTransactions ||
                "No recent transactions"}
            </p>

            <p className="text-xs text-slate-400 mt-1">
              {t.dashboardPage.transactionsWillAppear ||
                "Transactions will appear here once activity starts."}
            </p>
          </div>
        ) : (
          transactions.map((item, index) => {
            const isWithdrawal = item.type === "withdrawal";
            const amount = Number(item.amount) || 0;

            return (
              <div
                key={item.id || `${item.type}-${index}`}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/40"
                style={{ background: "var(--bg-main)" }}
              >
                <div className="min-w-0 flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-lg hidden xs:block ${
                      isWithdrawal
                        ? "bg-rose-500/10 text-rose-500"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                    }`}
                  >
                    {isWithdrawal ? (
                      <ArrowDownRight size={16} />
                    ) : (
                      <CreditCard size={16} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-xs sm:text-sm truncate">
                      {item.user}
                    </p>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {getTransactionType(item)}
                    </p>

                    {item.createdAt && (
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                        {formatDateTime(item.createdAt)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-right flex-shrink-0 pl-2">
                  <div className="flex items-center justify-end gap-1">
                    {!isWithdrawal && (
                      <ArrowUpRight
                        size={13}
                        className="text-emerald-500"
                      />
                    )}

                    <p
                      className={`font-bold text-xs sm:text-sm ${
                        isWithdrawal
                          ? "text-rose-500"
                          : "text-emerald-500"
                      }`}
                    >
                      {isWithdrawal ? "-" : "+"}$
                      {amount.toLocaleString()}
                    </p>
                  </div>

                  <span
                    className={`text-[10px] font-semibold ${
                      item.status === "Completed"
                        ? "text-emerald-500"
                        : item.status === "Pending"
                          ? "text-amber-500"
                          : "text-rose-500"
                    }`}
                  >
                    {getStatusLabel(item.status)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default RecentTransactions;