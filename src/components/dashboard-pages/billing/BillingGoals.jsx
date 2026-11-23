import { useState } from "react";
import { Target, Check, Save } from "lucide-react";

function BillingGoals({
  t,
  goals = {},
  setGoals,
  handleSaveGoals,
}) {
  const [isSaved, setIsSaved] = useState(false);

  // دالة تحكم بالإنبوت لتسهيل الكتابة وإمكانية مسح الرقم بالكامل دون ظهور NaN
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

  return (
    <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-7 shadow-sm transition-all duration-300 backdrop-blur-xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Target className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-base sm:text-lg text-slate-800 dark:text-white tracking-wide">
            {t.billingPage.businessGoals}
          </h3>
        </div>

        <span className="text-[11px] px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold tracking-wider uppercase border border-indigo-500/20">
          {t.billingPage.targets}
        </span>
      </div>

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Customers Goal */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.customersGoal}
          </label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.customers ?? ""}
            onChange={(e) => handleInputChange("customers", e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-sm font-medium outline-none text-slate-900 dark:text-white transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>

        {/* Revenue Goal */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.revenueGoal}
          </label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.subscriptions ?? ""}
            onChange={(e) => handleInputChange("subscriptions", e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-sm font-medium outline-none text-slate-900 dark:text-white transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>

        {/* Orders Goal */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.ordersGoal}
          </label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.orders ?? ""}
            onChange={(e) => handleInputChange("orders", e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-sm font-medium outline-none text-slate-900 dark:text-white transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>

        {/* Product Sales Goal */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1 mb-1.5">
            {t.billingPage.productSalesGoal}
          </label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={goals.sales ?? ""}
            onChange={(e) => handleInputChange("sales", e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-sm font-medium outline-none text-slate-900 dark:text-white transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>
      </div>

      {/* Footer Save Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={onSave}
          className={`inline-flex items-center gap-2 px-6 h-11 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md cursor-pointer active:scale-[0.98] ${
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