import { X, DollarSign, Save } from "lucide-react";

export default function PlanModal({
  modalPlan,
  isNewPlan,
  t,
  onClose,
  onSave,
  onUpdateField,
  onUpdateLocalizedField,
  onUpdateFeature,
  onAddFeature,
  onRemoveFeature,
}) {
  if (!modalPlan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111827]">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#111827]/80">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isNewPlan
              ? t.plans.addPlan
              : t.plans.editDetails || "Edit Plan Details"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content Form */}
        <div className="space-y-8 p-6">
          {/* EN / AR Localized Fields */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* English inputs */}
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#0f172a]">
              <div className="flex items-center gap-2">
                <span>🇺🇸</span>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  English
                </h3>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.plans.name}
                </label>
                <input
                  value={modalPlan.name?.en || ""}
                  onChange={(e) =>
                    onUpdateLocalizedField("name", "en", e.target.value)
                  }
                  placeholder="Personal License"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.plans.description}
                </label>
                <textarea
                  rows={3}
                  value={modalPlan.description?.en || ""}
                  onChange={(e) =>
                    onUpdateLocalizedField("description", "en", e.target.value)
                  }
                  placeholder="Describe this plan..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Arabic inputs */}
            <div
              dir="rtl"
              className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#0f172a]"
            >
              <div className="flex items-center gap-2">
                <span>🇪🇬</span>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  العربية
                </h3>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.plans.name}
                </label>
                <input
                  value={modalPlan.name?.ar || ""}
                  onChange={(e) =>
                    onUpdateLocalizedField("name", "ar", e.target.value)
                  }
                  placeholder="الترخيص الشخصي"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.plans.description}
                </label>
                <textarea
                  rows={3}
                  value={modalPlan.description?.ar || ""}
                  onChange={(e) =>
                    onUpdateLocalizedField("description", "ar", e.target.value)
                  }
                  placeholder="اكتب وصف الخطة..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Price & Checkboxes */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div>
              <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t.plans.price}
              </label>
              <div className="relative w-full">
                <DollarSign
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  size={18}
                />
                <input
                  type="number"
                  value={modalPlan.price}
                  onChange={(e) => onUpdateField("price", e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#0f172a] dark:text-white"
                />
              </div>
            </div>

            <div className="flex items-end">
              <label className="flex cursor-pointer items-center gap-3 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={modalPlan.popular || false}
                  onChange={(e) => onUpdateField("popular", e.target.checked)}
                  className="h-4 w-4 rounded accent-indigo-600"
                />
                <span>{t.plans.mostPopular}</span>
              </label>
            </div>

            <div className="flex items-end">
              <label className="flex cursor-pointer items-center gap-3 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={modalPlan.premium || false}
                  onChange={(e) => onUpdateField("premium", e.target.checked)}
                  className="h-4 w-4 rounded accent-indigo-600"
                />
                <span>{t.plans.PremiumPlan}</span>
              </label>
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {t.plans.features}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.plans.featuresDescription}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* English Features */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#0f172a]">
                <div className="flex items-center gap-2">
                  <span>🇺🇸</span>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    English Features
                  </h4>
                </div>

                {modalPlan.features?.map((feature, index) => (
                  <div key={`en-${index}`} className="flex gap-2">
                    <input
                      value={feature.en || ""}
                      onChange={(e) =>
                        onUpdateFeature(index, "en", e.target.value)
                      }
                      placeholder="Enter feature..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveFeature(index)}
                      className="rounded-xl bg-red-500/10 px-3 text-red-400 hover:bg-red-500/20"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Arabic Features */}
              <div
                dir="rtl"
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#0f172a]"
              >
                <div className="flex items-center gap-2">
                  <span>🇪🇬</span>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    المميزات بالعربية
                  </h4>
                </div>

                {modalPlan.features?.map((feature, index) => (
                  <div key={`ar-${index}`} className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onRemoveFeature(index)}
                      className="rounded-xl bg-red-500/10 px-3 text-red-400 hover:bg-red-500/20"
                    >
                      ✕
                    </button>
                    <input
                      value={feature.ar || ""}
                      onChange={(e) =>
                        onUpdateFeature(index, "ar", e.target.value)
                      }
                      placeholder="اكتب الميزة..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onAddFeature}
              className="w-full rounded-xl border border-dashed border-indigo-300 bg-indigo-50 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/5 dark:text-indigo-300 dark:hover:bg-indigo-500/10"
            >
              + {t.plans.addFeature}
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-white/10 dark:bg-[#1e293b]/50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-white/5"
          >
            {t.plans.cancel || "Cancel"}
          </button>
          <button
            type="button"
            onClick={onSave}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            <Save size={16} />
            {t.plans.save || "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}