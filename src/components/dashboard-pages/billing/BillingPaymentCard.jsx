function BillingPaymentCard({
  t,
  cardInfo,
  formatCardDisplay,
  handleOpenModal,
}) {
  return (
    <div className="min-w-0 p-4 sm:p-6 lg:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-between gap-3 mb-5">
        <h2 className="min-w-0 text-base sm:text-lg font-bold tracking-wide text-slate-800 dark:text-slate-100 break-words">
          {t.billingPage.payoutSettlement}
        </h2>

        <button
          onClick={handleOpenModal}
          className="shrink-0 text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 border border-indigo-200/50 dark:border-indigo-800/50 transition-all cursor-pointer"
        >
          {t.billingPage.manage}
        </button>
      </div>

      <div className="relative overflow-hidden w-full min-w-0 min-h-[190px] sm:min-h-[208px] rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4 sm:p-6 text-white border border-white/10 shadow-2xl group/card flex flex-col justify-between">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/15 rounded-full blur-2xl group-hover/card:bg-indigo-500/25 transition-all duration-500 pointer-events-none" />

        <div className="flex justify-between items-center gap-3 w-full relative z-10">
          <div className="shrink-0 w-10 h-7 rounded-md bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 p-0.5 border border-amber-200/40 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="w-full h-1/3 border-b border-amber-600/30 grid grid-cols-2 gap-0.5">
              <div className="border-r border-amber-600/30" />
            </div>

            <div className="w-full h-1/3 grid grid-cols-2 gap-0.5">
              <div className="border-r border-amber-600/30" />
            </div>
          </div>

          <span className="min-w-0 text-[9px] sm:text-[10px] uppercase font-bold tracking-wider sm:tracking-widest bg-white/10 px-2 sm:px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 text-slate-200 text-center break-words">
            {t.billingPage.merchantAccount}
          </span>
        </div>

        <div className="my-auto pt-4 relative z-10 min-w-0" dir="ltr">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">
            {t.billingPage.cardNumber}
          </p>

          <h3 className="text-lg min-[400px]:text-xl sm:text-2xl font-mono tracking-wider sm:tracking-widest font-bold text-white drop-shadow-sm select-all break-words">
            {formatCardDisplay(cardInfo.number)}
          </h3>
        </div>

        <div className="flex justify-between items-end gap-3 w-full pt-3 border-t border-white/10 relative z-10">
          <div dir="ltr" className="text-left">
            <p className="text-[9px] text-slate-400 uppercase tracking-wider font-medium">
              {t.billingPage.expires}
            </p>

            <p className="text-xs sm:text-sm font-mono font-bold text-slate-200">
              {cardInfo.expiry}
            </p>
          </div>

          <div className="flex -space-x-2 opacity-80 group-hover/card:opacity-100 transition-opacity shrink-0">
            <div className="w-6 h-6 rounded-full bg-rose-500/80 backdrop-blur-sm" />
            <div className="w-6 h-6 rounded-full bg-amber-500/80 backdrop-blur-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingPaymentCard;