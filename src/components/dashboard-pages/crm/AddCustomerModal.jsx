export default function AddCustomerModal({
  t,
  isOpen,
  onClose,
  formData,
  setFormData,
  pricingPlans,
  getPlanName,
  onSubmit,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-2xl w-full max-w-sm max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border border-slate-200 dark:border-slate-800 shadow-2xl">
        <h2 className="text-lg font-bold mb-4">
          {t.crm.addCustomer}
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            required
            value={formData.name}
            placeholder={t.crmPage.name}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            required
            value={formData.email}
            type="email"
            placeholder={t.crmPage.email}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />

          <input
            required
            type="password"
            minLength={6}
            value={formData.password}
            placeholder={t.crmPage.password || "Password"}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                password: e.target.value,
              })
            }
          />

          <input
            placeholder={t.crmPage.phone}
            value={formData.phone}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />

          <input
            placeholder={t.crmPage.company}
            value={formData.company}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                company: e.target.value,
              })
            }
          />

          <select
            value={formData.plan}
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            onChange={(e) =>
              setFormData({
                ...formData,
                plan: e.target.value,
              })
            }
            required
          >
            <option value="" disabled>
              {t.crmPage.plan}
            </option>

            {pricingPlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {getPlanName(plan.id)}
              </option>
            ))}
          </select>

          <select
            value={formData.paymentMethod}
            onChange={(e) =>
              setFormData({
                ...formData,
                paymentMethod: e.target.value,
              })
            }
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            <option value="Visa">Visa</option>
            <option value="MasterCard">MasterCard</option>
            <option value="PayPal">PayPal</option>
            <option value="Stripe">Stripe</option>
          </select>

          <select
            className="w-full min-w-0 p-3 text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value,
              })
            }
          >
            <option value="active">{t.crmPage.active}</option>
            <option value="pending">{t.crmPage.pending}</option>
            <option value="canceled">{t.crmPage.canceled}</option>
          </select>

          <div className="flex flex-col-reverse min-[360px]:flex-row gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm sm:text-base"
            >
              {t.cancel}
            </button>

            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm sm:text-base"
            >
              {t.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}