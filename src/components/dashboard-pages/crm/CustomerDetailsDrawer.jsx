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
      <div className="w-full max-w-md h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {t.crm.customerDetails}
          </h2>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Customer Initials */}
        <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-2xl font-bold uppercase">
          {initials}
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.name}
            </p>
            <p>{customer.name}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.email}
            </p>
            <p>{customer.email}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.phone}
            </p>
            <p>{customer.phone}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.company}
            </p>
            <p>{customer.company}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.plan}
            </p>
            <p>{getPlanName(customer.plan)}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.revenue}
            </p>
            <p>${customer.revenue}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.paymentMethod}
            </p>
            <p>{customer.paymentMethod}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.subscription}
            </p>

            <p>
              {customer.subscriptionStatus === "paid"
                ? t.crmPage.paid || "Paid"
                : customer.subscriptionStatus === "pending"
                  ? t.crmPage.pending
                  : customer.subscriptionStatus || "-"}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.invoice}
            </p>

            <p>{customer.invoiceId}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              {t.crmPage.notes}
            </p>

            <p className="whitespace-pre-wrap">
              {customer.notes || t.crmPage.noNotes || "No notes"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}