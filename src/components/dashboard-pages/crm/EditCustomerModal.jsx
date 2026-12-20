export default function EditCustomerModal({
  t,
  customer,
  editFormData,
  setEditFormData,
  pricingPlans,
  getPlanName,
  onSubmit,
  onClose,
}) {
  if (!customer || !editFormData) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.crm.editCustomer}
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Manage subscription and CRM information.
          </p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="p-4 sm:p-5 space-y-5">
            {/* Customer Information */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Customer Information
                </h3>

                <span className="text-[11px] px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  Read only
                </span>
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                {/* Name */}
                <div className="min-w-0 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-[11px] text-slate-400 mb-1">
                    {t.crmPage.name}
                  </p>

                  <p className="text-sm font-medium text-slate-900 dark:text-white break-words">
                    {customer.name || "-"}
                  </p>
                </div>

                {/* Email */}
                <div className="min-w-0 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-[11px] text-slate-400 mb-1">
                    {t.crmPage.email}
                  </p>

                  <p className="text-sm font-medium text-slate-900 dark:text-white break-all">
                    {customer.email || "-"}
                  </p>
                </div>

                {/* Phone */}
                <div className="min-w-0 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-[11px] text-slate-400 mb-1">
                    {t.crmPage.phone}
                  </p>

                  <p className="text-sm font-medium text-slate-900 dark:text-white break-words">
                    {customer.phone || "-"}
                  </p>
                </div>

                {/* Company */}
                <div className="min-w-0 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-[11px] text-slate-400 mb-1">
                    {t.crmPage.company}
                  </p>

                  <p className="text-sm font-medium text-slate-900 dark:text-white break-words">
                    {customer.company || "-"}
                  </p>
                </div>
              </div>
            </div>

            {/* CRM Management */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                CRM Management
              </h3>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                {/* Plan */}
                <div className="min-w-0">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.crmPage.plan}
                  </label>

                  <select
                    value={editFormData.plan || ""}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        plan: e.target.value,
                      })
                    }
                    className="w-full min-w-0 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                    required
                  >
                    {pricingPlans.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {getPlanName(plan.id)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment */}
                <div className="min-w-0">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    Payment Method
                  </label>

                  <select
                    value={editFormData.paymentMethod || "Visa"}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        paymentMethod: e.target.value,
                      })
                    }
                    className="w-full min-w-0 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                  >
                    <option value="Visa">Visa</option>
                    <option value="MasterCard">MasterCard</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Stripe">Stripe</option>
                  </select>
                </div>

                {/* Status */}
                <div className="min-w-0 min-[420px]:col-span-2">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    Status
                  </label>

                  <select
                    value={editFormData.status || "active"}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        status: e.target.value,
                      })
                    }
                    className="w-full min-w-0 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
                  >
                    <option value="active">
                      {t.crmPage.active}
                    </option>

                    <option value="pending">
                      {t.crmPage.pending}
                    </option>

                    <option value="canceled">
                      {t.crmPage.canceled}
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                {t.crmPage.notes}
              </label>

              <textarea
                value={editFormData.notes || ""}
                onChange={(e) =>
                  setEditFormData({
                    ...editFormData,
                    notes: e.target.value,
                  })
                }
                rows="3"
                placeholder={t.crmPage.notes}
                className="w-full min-w-0 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse min-[360px]:flex-row gap-2 sm:gap-3 px-4 sm:px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition"
            >
              {t.crmPage.cancel}
            </button>

            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
            >
              {t.crmPage.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}