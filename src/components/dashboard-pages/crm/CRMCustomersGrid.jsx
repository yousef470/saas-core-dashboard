import CRMCustomerCard from "./CRMCustomerCard";

export default function CRMCustomersGrid({
  t,
  customers,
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
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {customers.length === 0 ? (
        <div className="col-span-full p-16 text-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          <h3 className="text-xl font-semibold">
            {t.crmPage.noCustomers}
          </h3>

          <p className="mt-2 text-slate-500">
            {t.crmPage.noCustomersSubtitle}
          </p>
        </div>
      ) : (
        customers.map((customer) => (
          <CRMCustomerCard
            key={customer.id}
            t={t}
            customer={customer}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            setSelectedCustomer={setSelectedCustomer}
            setEditingCustomer={setEditingCustomer}
            setEditFormData={setEditFormData}
            deleteCustomer={deleteCustomer}
            onWorkspace={onWorkspace}
            getPlanName={getPlanName}
            getPlanStyle={getPlanStyle}
            getStatusStyle={getStatusStyle}
          />
        ))
      )}
    </div>
  );
}