function KanbanAssigneeSelect({
  value,
  onChange,
  employees,
  lang,
  disabled = false,
}) {
  const label =
    lang === "ar"
      ? "تعيين المهمة إلى"
      : "Assign task to";

  const unassignedLabel =
    lang === "ar"
      ? "غير محدد"
      : "Unassigned";

  return (
    <div className="space-y-2 min-w-0 w-full">
      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="
          w-full min-w-0
          h-11
          px-3 sm:px-4
          rounded-xl
          bg-slate-50
          dark:bg-slate-800
          border
          border-slate-200
          dark:border-white/10
          text-slate-900
          dark:text-white
          outline-none
          focus:border-indigo-500
          focus:ring-2
          focus:ring-indigo-500/20
          disabled:opacity-60
          disabled:cursor-not-allowed
        "
      >
        <option value="">
          {unassignedLabel}
        </option>

        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>
            {employee.name} — {employee.email}
          </option>
        ))}
      </select>
    </div>
  );
}

export default KanbanAssigneeSelect;