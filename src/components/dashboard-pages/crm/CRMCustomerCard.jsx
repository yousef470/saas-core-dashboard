import { FiMoreVertical } from "react-icons/fi";

export default function CRMCustomerCard({
  t,
  customer,
  openMenu,
  setOpenMenu,
  setSelectedCustomer,
  setEditingCustomer,
  setEditFormData,
  deleteCustomer,
  onWorkspace,
  getPlanName,
  getPlanStyle,
  getStatusStyle,
}) {
  const initials =
    customer.name?.trim().slice(0, 2).toUpperCase() || "?";

  return (
    <div className="relative min-w-0 overflow-visible bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full flex items-center justify-center bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-slate-900 dark:text-white break-words">
              {customer.name}
            </h3>

            <p className="text-xs text-slate-500 break-all mt-1">
              {customer.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpenMenu(openMenu === customer.id ? null : customer.id);
          }}
          aria-label="Customer actions"
          className="shrink-0 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <FiMoreVertical />
        </button>
      </div>

      {/* Company Details */}
      <div className="mt-5 space-y-2 text-sm min-w-0">
        <p className="break-words">
          <span className="text-slate-500">{t.crmPage.company}</span>{" "}
          {customer.company || "-"}
        </p>

        <p className="break-words">
          <span className="text-slate-500">{t.crmPage.phone}</span>{" "}
          {customer.phone || "-"}
        </p>

        <p className="break-words">
          <span className="text-slate-500">{t.crmPage.revenue}</span>{" "}
          ${customer.revenue}
        </p>

        <p className="break-words">
          <span className="text-slate-500">{t.crmPage.joined}</span>{" "}
          {customer.date}
        </p>
      </div>

      {/* Plan + Status */}
      <div className="flex flex-wrap gap-2 mt-5">
        <span
          className={`max-w-full px-3 py-1 rounded-full text-xs break-words ${getPlanStyle(
            customer.plan,
          )}`}
        >
          {getPlanName(customer.plan)}
        </span>

        <span
          className={`max-w-full px-3 py-1 rounded-full text-xs break-words ${getStatusStyle(
            customer.status,
          )}`}
        >
          {customer.status === "active"
            ? t.crmPage.active
            : customer.status === "pending"
              ? t.crmPage.pending
              : customer.status === "canceled"
                ? t.crmPage.canceled
                : customer.status}
        </span>
      </div>

      {/* Menu */}
      {openMenu === customer.id && (
        <div className="absolute top-14 right-3 sm:right-4 z-50 w-44 max-w-[calc(100%-1.5rem)] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => {
              setSelectedCustomer(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.view}
          </button>

          <button
            type="button"
            onClick={() => {
              setEditingCustomer(customer);
              setEditFormData(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.edit}
          </button>

          <button
            type="button"
            onClick={() => {
              onWorkspace(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.Workspace}
          </button>

          <button
            type="button"
            onClick={() => {
              deleteCustomer(customer.id);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left text-sm text-red-500 hover:bg-red-500/10"
          >
            {t.crmPage.delete}
          </button>
        </div>
      )}
    </div>
  );
}