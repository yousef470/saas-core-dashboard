import { DollarSign } from "lucide-react";

function SalaryModal({
  salaryUser,
  salaryData,
  setSalaryData,
  onClose,
  onSave,
  t,
}) {
  if (!salaryUser) return null;

  const netSalary =
    (Number(salaryData.baseSalary) || 0) +
    (Number(salaryData.allowances) || 0) -
    (Number(salaryData.deductions) || 0);

  const handleFocus = (field) => {
    if (salaryData[field] === 0 || salaryData[field] === "0") {
      setSalaryData({
        ...salaryData,
        [field]: "",
      });
    }
  };

  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <DollarSign
          className="text-indigo-600 dark:text-indigo-400"
          size={22}
        />

        <h2 className="text-xl font-bold">
          {t.usersPage.payrollConfiguration}
        </h2>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {t.usersPage.payrollFor}{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {salaryUser.name}
        </span>
      </p>

      <div className="space-y-4">
        {/* Base Salary */}
        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1">
            {t.usersPage.baseSalary} ($)
          </label>

          <input
            type="number"
            value={salaryData.baseSalary}
            onFocus={() => handleFocus("baseSalary")}
            className="w-full h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            onChange={(e) =>
              setSalaryData({
                ...salaryData,
                baseSalary: e.target.value,
              })
            }
          />
        </div>

        {/* Allowances */}
        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1">
            {t.usersPage.allowances} ($)
          </label>

          <input
            type="number"
            value={salaryData.allowances}
            onFocus={() => handleFocus("allowances")}
            className="w-full h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-emerald-600 font-medium focus:outline-none focus:border-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            onChange={(e) =>
              setSalaryData({
                ...salaryData,
                allowances: e.target.value,
              })
            }
          />
        </div>

        {/* Deductions */}
        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1">
            {t.usersPage.deductions} ($)
          </label>

          <input
            type="number"
            value={salaryData.deductions}
            onFocus={() => handleFocus("deductions")}
            className="w-full h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-red-500 font-medium focus:outline-none focus:border-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            onChange={(e) =>
              setSalaryData({
                ...salaryData,
                deductions: e.target.value,
              })
            }
          />
        </div>
      </div>

      {/* Net Salary Preview */}
      <div className="mt-4 p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 flex justify-between items-center">
        <span className="text-sm font-medium text-indigo-900 dark:text-indigo-300">
          {t.usersPage.estimatedNetSalary}
        </span>

        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
          ${netSalary}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={onClose}
          className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
        >
          {t.usersPage.cancel}
        </button>

        <button
          onClick={onSave}
          className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
        >
          {t.usersPage.savePayroll}
        </button>
      </div>
    </>
  );
}

export default SalaryModal;