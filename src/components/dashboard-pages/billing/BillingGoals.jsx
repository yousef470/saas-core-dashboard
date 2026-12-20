import { useState } from "react";
import { Target, Check, Save } from "lucide-react";

function BillingGoals({
  t,
  goals = {},
  setGoals,
  handleSaveGoals,
}) {
  const [isSaved, setIsSaved] = useState(false);

  const handleInputChange = (field, value) => {
    if (value === "") {
      setGoals((prev) => ({ ...prev, [field]: "" }));
      return;
    }

    const numValue = Number(value);

    if (!isNaN(numValue)) {
      setGoals((prev) => ({ ...prev, [field]: numValue }));
    }
  };

  const onSave = (e) => {
    e.preventDefault();
    handleSaveGoals();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const inputClassName =
    "w-full min-w-0 h-11 px-3 sm:px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-sm font-medium outline-none text-slate-900 dark:text-white transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

  return (
    <div className="min-w-0 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 sm:p-6 lg:p-7 shadow-sm transition-all duration-300 backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col min-[400px]:flex-row min-[400px]:items-center justify-between gap-3 mb-5 sm:mb-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="shrink-0 p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Target className="w-4 h-4" />
          </div>

          <h3 className="min-w-0 font-bold text-base sm:text-lg text-slate-800 dark:text-white tracking-wide break-words">
            {t.billingPage.businessGoals}
          </h3>
        </div>

        <span className="self-start min-[400px]:self-auto shrink-0 text-[11px] px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold tracking-wider uppercase border border-indigo-500/20">
          {t.billingPage.targets}
        </span>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {/* Customers Goal */}
        <div className="flex flex-col min-w-0">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.customersGoal}
          </label>

          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.customers ?? ""}
            onChange={(e) =>
              handleInputChange("customers", e.target.value)
            }
            className={inputClassName}
          />
        </div>

        {/* Revenue Goal */}
        <div className="flex flex-col min-w-0">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.revenueGoal}
          </label>

          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.subscriptions ?? ""}
            onChange={(e) =>
              handleInputChange("subscriptions", e.target.value)
            }
            className={inputClassName}
          />
        </div>

        {/* Orders Goal */}
        <div className="flex flex-col min-w-0">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.ordersGoal}
          </label>

          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.orders ?? ""}
            onChange={(e) =>
              handleInputChange("orders", e.target.value)
            }
            className={inputClassName}
          />
        </div>

        {/* Product Sales Goal */}
        <div className="flex flex-col min-w-0">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.productSalesGoal}
          </label>

          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.sales ?? ""}
            onChange={(e) =>
              handleInputChange("sales", e.target.value)
            }
            className={inputClassName}
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="flex mt-5 sm:mt-6">
        <button
          onClick={onSave}
          className={`w-full inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md cursor-pointer active:scale-[0.98] ${
            isSaved
              ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
              : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20"
          }`}
        >
          {isSaved ? (
            <>
              <Check className="w-4 h-4" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{t.billingPage.saveGoals}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default BillingGoals;