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
    <div className="relative overflow-visible bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
      {/* Card Header */}
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <div className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            {initials}
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {customer.name}
            </h3>

            <p className="text-xs text-slate-500">
              {customer.email}
            </p>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setOpenMenu(openMenu === customer.id ? null : customer.id);
          }}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <FiMoreVertical />
        </button>
      </div>

      {/* Company Details */}
      <div className="mt-5 space-y-2 text-sm">
        <p>
          <span className="text-slate-500">{t.crmPage.company}</span>{" "}
          {customer.company}
        </p>

        <p>
          <span className="text-slate-500">{t.crmPage.phone}</span>{" "}
          {customer.phone}
        </p>

        <p>
          <span className="text-slate-500">{t.crmPage.revenue}</span>{" "}
          ${customer.revenue}
        </p>

        <p>
          <span className="text-slate-500">{t.crmPage.joined}</span>{" "}
          {customer.date}
        </p>
      </div>

      {/* Plan + Status */}
      <div className="flex gap-2 mt-5">
        <span
          className={`px-3 py-1 rounded-full text-xs ${getPlanStyle(
            customer.plan,
          )}`}
        >
          {getPlanName(customer.plan)}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-xs ${getStatusStyle(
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
        <div className="absolute top-14 right-4 z-50 w-44 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
          <button
            onClick={() => {
              setSelectedCustomer(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.view}
          </button>

          <button
            onClick={() => {
              setEditingCustomer(customer);
              setEditFormData(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.edit}
          </button>

          <button
            onClick={() => {
              onWorkspace(customer);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t.crmPage.Workspace}
          </button>

          <button
            onClick={() => {
              deleteCustomer(customer.id);
              setOpenMenu(null);
            }}
            className="w-full px-4 py-3 text-left text-red-500 hover:bg-red-500/10"
          >
            {t.crmPage.delete}
          </button>
        </div>
      )}
    </div>
  );
}