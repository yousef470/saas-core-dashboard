import { XCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Avatar from "../../ui/Avatar";

const getStatusBadge = (status, t) => {
  const styles = {
    Completed:
      "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Pending:
      "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Cancelled:
      "bg-rose-500/10 text-rose-500 border-rose-500/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
        styles[status] || styles.Pending
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />

      {status === "Completed"
        ? t.ordersPage.status.completed
        : status === "Pending"
          ? t.ordersPage.status.pending
          : t.ordersPage.status.cancelled}
    </span>
  );
};

const selectStyle = {
  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 16px center",
  backgroundSize: "16px",
};

const inputClass =
  "w-full min-w-0 h-12 px-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all";

function OrdersModals({
  t,
  selectedOrder,
  setSelectedOrder,
  showAddModal,
  setShowAddModal,
  newOrder,
  setNewOrder,
  customers,
  handleExistingCustomerChange,
  handleAddOrder,
  editModal,
  setEditModal,
  handleUpdateOrder,
  deleteModal,
  setDeleteModal,
  isGuestAdmin,
  setOrders,
  deleteOrder,
  setSelectedOrders,
}) {
  return (
    <AnimatePresence>
      {/* View Order Modal */}
      {selectedOrder && (
        <div
          onClick={() => setSelectedOrder(null)}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-[99999] overflow-y-auto"
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 shadow-2xl border border-slate-100 dark:border-white/10 space-y-5"
          >
            <div className="flex items-center gap-3 sm:gap-4 border-b border-slate-100 dark:border-white/5 pb-4 min-w-0">
              <Avatar
                src={selectedOrder.avatar}
                name={
                  selectedOrder.customerName ||
                  selectedOrder.customer?.fullName ||
                  selectedOrder.customer
                }
                size={52}
              />

              <div className="min-w-0">
                <h3 className="font-black text-lg sm:text-xl truncate">
                  {selectedOrder.customerName ||
                    selectedOrder.customer?.fullName ||
                    selectedOrder.customer}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 truncate">
                  {selectedOrder.customerEmail ||
                    selectedOrder.customer?.email ||
                    selectedOrder.email}
                </p>
              </div>
            </div>

            <h2 className="text-base sm:text-lg font-black tracking-normal">
              {t.ordersPage.modals.view.title}
            </h2>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-400">
                  {t.ordersPage.modals.view.orderId}
                </span>

                <span className="font-mono font-bold break-all text-end">
                  {selectedOrder.id}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-400">
                  {t.ordersPage.modals.view.date}
                </span>

                <span className="text-end">
                  {selectedOrder.date ||
                    (selectedOrder.createdAt
                      ? new Date(
                          selectedOrder.createdAt,
                        ).toLocaleDateString()
                      : "-")}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3">
                <span className="text-slate-400">
                  {t.ordersPage.modals.view.status}
                </span>

                {getStatusBadge(selectedOrder.status, t)}
              </div>

              <div className="border-t border-slate-100 dark:border-white/5 my-2 pt-3 flex justify-between items-center gap-3">
                <span className="font-bold">
                  {t.ordersPage.modals.view.total}
                </span>

                <span className="font-black text-lg">
                  {typeof selectedOrder.total === "number"
                    ? `$${selectedOrder.total.toFixed(2)}`
                    : selectedOrder.total || "$0.00"}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full h-11 sm:h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl sm:rounded-2xl hover:opacity-90 transition-opacity"
            >
              {t.ordersPage.modals.view.close}
            </button>
          </motion.div>
        </div>
      )}

      {/* Add Order Modal */}
      {showAddModal && (
        <div
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-[9999] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 sm:p-6 shadow-2xl space-y-5"
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-normal">
                {t.ordersPage.modals.add.title}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                {t.ordersPage.modals.add.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {/* Existing Customer */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400">
                  {t?.ordersPage?.modals?.add?.existingCustomer ||
                    "Existing Customer"}
                </label>

                <select
                  value={newOrder.customerId || ""}
                  onChange={handleExistingCustomerChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                  style={selectStyle}
                >
                  <option value="">
                    {customers.length > 0
                      ? t?.ordersPage?.modals?.add?.manualCustomer ||
                        "Enter customer manually"
                      : t?.ordersPage?.modals?.add?.noCustomers ||
                        "No existing customers"}
                  </option>

                  {customers.map((customer) => (
                    <option
                      key={customer.id}
                      value={customer.id}
                    >
                      {customer.name ||
                        customer.fullName ||
                        customer.email}
                      {" — "}
                      {customer.email}
                    </option>
                  ))}
                </select>

                {newOrder.customerId && (
                  <div className="flex items-center gap-3 p-3 rounded-xl sm:rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                    <Avatar
                      src={newOrder.avatar}
                      name={newOrder.customer}
                      size={40}
                    />

                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">
                        {newOrder.customer}
                      </p>

                      <p className="text-xs text-slate-400 truncate">
                        {newOrder.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <input
                placeholder={t.ordersPage.modals.add.customer}
                value={newOrder.customer}
                onChange={(e) =>
                  setNewOrder({
                    ...newOrder,
                    customer: e.target.value,
                    customerId: null,
                    avatar: "",
                  })
                }
                className={inputClass}
              />

              <input
                type="email"
                placeholder={t.ordersPage.modals.add.email}
                value={newOrder.email}
                onChange={(e) =>
                  setNewOrder({
                    ...newOrder,
                    email: e.target.value,
                    customerId: null,
                  })
                }
                className={inputClass}
              />

              <input
                placeholder={t.ordersPage.modals.add.total}
                value={newOrder.total}
                onChange={(e) =>
                  setNewOrder({
                    ...newOrder,
                    total: e.target.value,
                  })
                }
                inputMode="decimal"
                className={inputClass}
              />

              <select
                value={newOrder.status}
                onChange={(e) =>
                  setNewOrder({
                    ...newOrder,
                    status: e.target.value,
                  })
                }
                className={`${inputClass} appearance-none cursor-pointer`}
                style={selectStyle}
              >
                <option value="Pending">
                  {t.ordersPage.status.pending}
                </option>

                <option value="Completed">
                  {t.ordersPage.status.completed}
                </option>

                <option value="Cancelled">
                  {t.ordersPage.status.cancelled}
                </option>
              </select>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="w-full sm:w-auto px-5 h-11 rounded-xl border border-slate-300 dark:border-white/10 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
              >
                {t.ordersPage.common.cancel}
              </button>

              <button
                onClick={handleAddOrder}
                className="w-full sm:w-auto px-5 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-600/10 transition-colors"
              >
                {t.ordersPage.modals.add.save}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Order Modal */}
      {editModal && (
        <div className="fixed inset-0 z-[9999] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-4 sm:p-6 shadow-2xl space-y-5"
          >
            <h2 className="text-xl sm:text-2xl font-black tracking-normal break-words">
              {t.ordersPage.modals.edit.title} #{editModal.id}
            </h2>

            <div className="space-y-3.5">
              <input
                value={editModal.customer}
                onChange={(e) =>
                  setEditModal({
                    ...editModal,
                    customer: e.target.value,
                  })
                }
                className={inputClass}
              />

              <input
                type="email"
                value={editModal.email}
                onChange={(e) =>
                  setEditModal({
                    ...editModal,
                    email: e.target.value,
                  })
                }
                className={inputClass}
              />

              <input
                value={editModal.total}
                onChange={(e) =>
                  setEditModal({
                    ...editModal,
                    total: e.target.value,
                  })
                }
                inputMode="decimal"
                className={inputClass}
              />

              <select
                value={editModal.status}
                onChange={(e) =>
                  setEditModal({
                    ...editModal,
                    status: e.target.value,
                  })
                }
                className={`${inputClass} appearance-none cursor-pointer`}
                style={selectStyle}
              >
                <option value="Pending">
                  {t.ordersPage.status.pending}
                </option>

                <option value="Completed">
                  {t.ordersPage.status.completed}
                </option>

                <option value="Cancelled">
                  {t.ordersPage.status.cancelled}
                </option>
              </select>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3 pt-2">
              <button
                onClick={() => setEditModal(null)}
                className="w-full sm:w-auto px-5 h-11 rounded-xl border border-slate-300 dark:border-white/10 text-sm font-semibold transition-colors"
              >
                {t.ordersPage.common.cancel}
              </button>

              <button
                onClick={handleUpdateOrder}
                className="w-full sm:w-auto px-5 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-600/10 transition-colors"
              >
                {t.ordersPage.common.saveChanges}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Order Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-[9999] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-sm rounded-2xl sm:rounded-[2rem] bg-white dark:bg-slate-900 p-5 sm:p-6 border border-slate-100 dark:border-white/5 shadow-2xl text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto shadow-inner">
              <XCircle size={24} />
            </div>

            <div>
              <h2 className="text-xl font-black">
                {t.ordersPage.modals.delete.title}
              </h2>

              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500 leading-relaxed break-words">
                {t.ordersPage.modals.delete.description}{" "}

                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                  {deleteModal.id}
                </span>

                ? Action cannot be reversed.
              </p>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 pt-2">
              <button
                onClick={() => setDeleteModal(null)}
                className="flex-1 h-11 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-bold transition-colors"
              >
                {t.ordersPage.common.cancel}
              </button>

              <button
                onClick={() => {
                  if (isGuestAdmin) {
                    setOrders((prev) =>
                      prev.filter(
                        (order) => order.id !== deleteModal.id,
                      ),
                    );
                  } else {
                    setOrders(deleteOrder(deleteModal.id));
                  }

                  setSelectedOrders((prev) =>
                    prev.filter((id) => id !== deleteModal.id),
                  );

                  setDeleteModal(null);
                }}
                className="flex-1 h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm shadow-rose-600/20 transition-colors"
              >
                {t.ordersPage.modals.delete.confirm}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default OrdersModals;