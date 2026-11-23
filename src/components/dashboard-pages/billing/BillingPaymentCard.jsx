function BillingPaymentCard({
  t,
  cardInfo,
  formatCardDisplay,
  handleOpenModal,
}) {
  return (
    <div className="p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 relative overflow-hidden group">
      {/* Decorative Background Glow */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base sm:text-lg font-bold tracking-wide text-slate-800 dark:text-slate-100">
          {t.billingPage.payoutSettlement}
        </h2>
        
        <button
          onClick={handleOpenModal}
          className="text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 border border-indigo-200/50 dark:border-indigo-800/50 transition-all cursor-pointer"
        >
          {t.billingPage.manage}
        </button>
      </div>

      {/* Credit Card Visual */}
      <div className="relative overflow-hidden w-full h-52 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white border border-white/10 shadow-2xl group/card flex flex-col justify-between">
        {/* Glow effect on hover */}
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/15 rounded-full blur-2xl group-hover/card:bg-indigo-500/25 transition-all duration-500 pointer-events-none" />

        {/* Card Header: Chip & Badge */}
        <div className="flex justify-between items-center w-full z-10">
          {/* Realistic EMV Chip */}
          <div className="w-10 h-7 rounded-md bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 p-0.5 border border-amber-200/40 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="w-full h-1/3 border-b border-amber-600/30 grid grid-cols-2 gap-0.5">
              <div className="border-r border-amber-600/30" />
            </div>
            <div className="w-full h-1/3 grid grid-cols-2 gap-0.5">
              <div className="border-r border-amber-600/30" />
            </div>
          </div>

          <span className="text-[10px] uppercase font-bold tracking-widest bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 text-slate-200">
            {t.billingPage.merchantAccount}
          </span>
        </div>

        {/* Card Number */}
        <div className="my-auto pt-2 z-10" dir="ltr">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">
            {t.billingPage.cardNumber}
          </p>
          <h3 className="text-xl sm:text-2xl font-mono tracking-widest font-bold text-white drop-shadow-sm select-all">
            {formatCardDisplay(cardInfo.number)}
          </h3>
        </div>

        {/* Card Footer: Expiry & Payment Brand Symbol */}
        <div className="flex justify-between items-end w-full pt-3 border-t border-white/10 z-10">
          <div dir="ltr" className="text-left">
            <p className="text-[9px] text-slate-400 uppercase tracking-wider font-medium">
              {t.billingPage.expires}
            </p>
            <p className="text-xs sm:text-sm font-mono font-bold text-slate-200">
              {cardInfo.expiry}
            </p>
          </div>

          {/* Visa/Mastercard Decorative Overlapping Circles */}
          <div className="flex -space-x-2 opacity-80 group-hover/card:opacity-100 transition-opacity">
            <div className="w-6 h-6 rounded-full bg-rose-500/80 backdrop-blur-sm" />
            <div className="w-6 h-6 rounded-full bg-amber-500/80 backdrop-blur-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingPaymentCard;