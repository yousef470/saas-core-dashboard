import { AnimatePresence, motion } from "framer-motion";

function BillingCardModal({
  t,
  isModalOpen,
  setIsModalOpen,
  inputNumber,
  inputExpiry,
  handleCardNumberChange,
  handleExpiryChange,
  handleSaveCard,
}) {
  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            className="relative z-10 w-full max-w-md max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-y-auto min-w-0 p-4 sm:p-6 rounded-3xl border shadow-2xl"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              {t.billingPage.updateCard}
            </h3>

            <p className="text-xs text-slate-400 mb-5">
              {t.billingPage.updateCardDesc}
            </p>

            <form onSubmit={handleSaveCard} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  {t.billingPage.cardNumber}
                </label>

                <input
                  type="text"
                  required
                  placeholder="4242 4242 4242 4242"
                  value={inputNumber}
                  onChange={handleCardNumberChange}
                  maxLength="19"
                  className="w-full h-11 px-3 rounded-xl border text-sm font-mono tracking-widest font-semibold outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
                  style={{
                    background: "var(--bg-main)",
                    borderColor: "var(--border)",
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  {t.billingPage.expiryDate}
                </label>

                <input
                  type="text"
                  required
                  placeholder="MM/YY"
                  value={inputExpiry}
                  onChange={handleExpiryChange}
                  maxLength="5"
                  className="w-full h-11 px-3 rounded-xl border text-sm font-mono tracking-widest font-semibold outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
                  style={{
                    background: "var(--bg-main)",
                    borderColor: "var(--border)",
                  }}
                />
              </div>

              <div className="flex flex-col-reverse min-[400px]:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 min-w-0 h-11 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition"
                >
                  {t.billingPage.saveCard}
                </button>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full min-[400px]:w-auto px-5 h-11 rounded-xl border text-xs font-semibold text-slate-500"
                  style={{ borderColor: "var(--border)" }}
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

export default BillingCardModal;