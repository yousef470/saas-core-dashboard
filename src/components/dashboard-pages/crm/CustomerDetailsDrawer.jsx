export default function CustomerDetailsDrawer({
  t,
  customer,
  getPlanName,
  onClose,
}) {
  if (!customer) {
    return null;
  }

  const initials = customer.name?.trim().slice(0, 2).toUpperCase() || "?";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
      <div className="w-full sm:max-w-md h-full min-h-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-4 sm:p-6 overflow-y-auto overscroll-contain">
        <div className="flex justify-between items-center gap-3 mb-6">
          <h2 className="text-lg sm:text-xl font-bold min-w-0">
            {t.crm.customerDetails}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer details"
            className="w-9 h-9 flex-shrink-0 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Customer Initials */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto flex items-center justify-center bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xl sm:text-2xl font-bold uppercase">
          {initials}
        </div>

        <div className="mt-6 space-y-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.name}
            </p>
            <p className="break-words">{customer.name || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.email}
            </p>
            <p className="break-all">{customer.email || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.phone}
            </p>
            <p className="break-words">{customer.phone || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.company}
            </p>
            <p className="break-words">{customer.company || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.plan}
            </p>
            <p className="break-words">{getPlanName(customer.plan)}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.revenue}
            </p>
            <p className="break-words">${customer.revenue}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.paymentMethod}
            </p>
            <p className="break-words">{customer.paymentMethod || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.subscription}
            </p>

            <p className="break-words">
              {customer.subscriptionStatus === "paid"
                ? t.crmPage.paid || "Paid"
                : customer.subscriptionStatus === "pending"
                  ? t.crmPage.pending
                  : customer.subscriptionStatus || "-"}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.invoice}
            </p>

            <p className="break-words">{customer.invoiceId || "-"}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              {t.crmPage.notes}
            </p>

            <p className="whitespace-pre-wrap break-words">
              {customer.notes || t.crmPage.noNotes || "No notes"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}