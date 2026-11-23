export default function DeleteCustomerModal({
  t,
  customer,
  onClose,
  onConfirm,
}) {
  if (!customer) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center text-lg font-bold">
              !
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Delete Customer
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                This action cannot be undone.
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Are you sure you want to delete this customer?
          </p>

          <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-11 h-11 rounded-full object-cover"
            />

            <div className="min-w-0">
              <p className="font-semibold text-slate-900 dark:text-white truncate">
                {customer.name}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {customer.email}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-red-500">
            The customer will be removed from the CRM customer list.
          </p>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition"
          >
            {t.crmPage.cancel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
          >
            {t.crmPage.delete}
          </button>
        </div>
      </div>
    </div>
  );
}