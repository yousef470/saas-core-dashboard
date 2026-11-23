import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, CreditCard, Wallet, X } from "lucide-react";
import { useState } from "react";

function WithdrawModal({
  t,
  lang,
  isOpen,
  onClose,
  availableBalance = 0,
  cardInfo,
  onConfirm,
}) {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("merchant-account");
  const [error, setError] = useState("");

  const resetForm = () => {
    setAmount("");
    setMethod("merchant-account");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;

    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      setError(
        t.billingPage.withdrawInvalidAmount ||
          "Enter a valid withdrawal amount.",
      );
      return;
    }

    if (numericAmount > availableBalance) {
      setError(
        t.billingPage.withdrawInsufficientBalance ||
          "Withdrawal amount exceeds your available balance.",
      );
      return;
    }

    onConfirm({
      amount: numericAmount,
      method,
    });

    resetForm();
  };

  const formattedBalance = Number(availableBalance || 0).toLocaleString(
    lang === "ar" ? "ar-EG" : "en-US",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  );

  const formattedCard =
    cardInfo?.number
      ? `•••• •••• •••• ${cardInfo.number.replace(/\s+/g, "").slice(-4)}`
      : "•••• •••• •••• 4242";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          {/* Full Screen Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md mx-4 rounded-3xl border shadow-2xl overflow-hidden"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <ArrowDownToLine
                      size={18}
                      className="text-emerald-500"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.billingPage.withdrawTitle || "Withdraw Funds"}
                  </h3>
                </div>

                <p className="text-xs text-slate-400">
                  {t.billingPage.withdrawDescription ||
                    "Transfer available funds to your merchant account."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-500/10 transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5">
              {/* Available Balance */}
              <div className="rounded-2xl border p-4 bg-emerald-500/5 border-emerald-500/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.billingPage.availableBalance ||
                        "Available Balance"}
                    </p>

                    <p className="text-2xl font-black text-emerald-500 mt-1">
                      ${formattedBalance}
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <Wallet size={19} className="text-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {t.billingPage.withdrawAmount || "Withdrawal Amount"}
                </label>

                <div className="relative">
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 ${
                      lang === "ar" ? "right-3" : "left-3"
                    }`}
                  >
                    $
                  </span>

                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="0.00"
                    disabled={availableBalance <= 0}
                    className={`w-full h-12 rounded-xl border text-sm font-mono font-semibold outline-none focus:border-emerald-500 text-slate-800 dark:text-white ${
                      lang === "ar" ? "pr-8 pl-3" : "pl-8 pr-3"
                    }`}
                    style={{
                      background: "var(--bg-main)",
                      borderColor: error
                        ? "rgba(244,63,94,0.5)"
                        : "var(--border)",
                    }}
                  />
                </div>

                {error && (
                  <p className="text-[11px] text-rose-500 font-medium mt-1.5">
                    {error}
                  </p>
                )}
              </div>

              {/* Withdrawal Method */}
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {t.billingPage.withdrawMethod ||
                    "Withdrawal Method"}
                </label>

                <button
                  type="button"
                  onClick={() => setMethod("merchant-account")}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition cursor-pointer ${
                    method === "merchant-account"
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : ""
                  }`}
                  style={{
                    borderColor:
                      method === "merchant-account"
                        ? undefined
                        : "var(--border)",
                  }}
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <CreditCard
                      size={17}
                      className="text-indigo-500"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {t.billingPage.merchantAccount ||
                        "Merchant Account"}
                    </p>

                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {formattedCard}
                    </p>
                  </div>

                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      method === "merchant-account"
                        ? "border-emerald-500"
                        : "border-slate-400"
                    }`}
                  >
                    {method === "merchant-account" && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    )}
                  </div>
                </button>
              </div>

              {/* Demo Notice */}
              <div className="rounded-xl border border-amber-500/10 bg-amber-500/5 px-3 py-2.5">
                <p className="text-[11px] leading-relaxed text-amber-600 dark:text-amber-400">
                  {t.billingPage.withdrawDemoNotice ||
                    "This is a demo withdrawal. No real funds will be transferred."}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={
                    availableBalance <= 0 ||
                    !amount ||
                    Number(amount) <= 0
                  }
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-xs hover:opacity-95 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/10"
                >
                  {t.billingPage.confirmWithdrawal ||
                    "Confirm Withdrawal"}
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 h-11 rounded-xl border text-xs font-semibold text-slate-500 hover:bg-slate-500/5 transition"
                  style={{
                    borderColor: "var(--border)",
                  }}
                >
                  {t.billingPage.cancel}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default WithdrawModal;

