import { useState } from "react";
import {
  MoreVertical,
  ShoppingCart,
} from "lucide-react";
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
      className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border backdrop-blur-sm whitespace-nowrap ${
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

function OrderCard({
  order,
  t,
  isChecked,
  setSelectedOrders,
  setSelectedOrder,
  setEditModal,
  handleDeleteOrder,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const customerName =
    order.customerName ||
    order.customer?.fullName ||
    order.customer;

  const customerEmail =
    order.customerEmail ||
    order.customer?.email ||
    order.email;

  return (
    <div
      className={`w-full min-w-0 min-h-[250px] sm:min-h-[260px] p-3 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-300 flex flex-col justify-between relative group ${
        isChecked
          ? "bg-indigo-600/5 border-indigo-500 shadow-md shadow-indigo-500/5 ring-1 ring-indigo-500"
          : "bg-white dark:bg-slate-900/60 border-slate-200/80 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 hover:shadow-lg hover:bg-white dark:hover:bg-slate-900"
      }`}
    >
      {/* Customer and Menu */}
      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="relative shrink-0">
            <Avatar
              src={order.avatar}
              name={customerName}
              size={44}
              className="ring-2 ring-slate-100 dark:ring-white/5 sm:w-12 sm:h-12"
            />

            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedOrders((prev) => [
                    ...prev,
                    order.id,
                  ]);
                } else {
                  setSelectedOrders((prev) =>
                    prev.filter((id) => id !== order.id),
                  );
                }
              }}
              className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-md border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 cursor-pointer shadow"
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 truncate tracking-normal">
              {customerName}
            </h3>

            <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 truncate">
              {customerEmail}
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="relative shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 dark:text-slate-500 transition-all"
          >
            <MoreVertical size={18} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                  y: -10,
                }}
                onClick={(e) => e.stopPropagation()}
                className="absolute ltr:right-0 rtl:left-0 top-9 w-44 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-xl dark:shadow-black/40 p-1.5 z-40"
              >
                <button
                  onClick={() => {
                    setSelectedOrder(order);
                    setMenuOpen(false);
                  }}
                  className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-slate-700 dark:text-slate-200"
                >
                  {t?.ordersPage?.actions?.view}
                </button>

                <button
                  onClick={() => {
                    setEditModal({
                      ...order,
                      customer:
                        order.customerName ||
                        order.customer?.fullName ||
                        order.customer ||
                        "",
                      email:
                        order.customerEmail ||
                        order.customer?.email ||
                        order.email ||
                        "",
                    });

                    setMenuOpen(false);
                  }}
                  className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-slate-700 dark:text-slate-200"
                >
                  {t?.ordersPage?.actions?.edit}
                </button>

                <div className="my-1 border-t border-slate-100 dark:border-white/5" />

                <button
                  onClick={() => {
                    handleDeleteOrder(order.id);
                    setMenuOpen(false);
                  }}
                  className="w-full text-start px-3 py-2 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition-all"
                >
                  {t?.ordersPage?.actions?.delete}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Order Details */}
      <div className="my-4 space-y-2.5 border-t border-b border-slate-100 dark:border-white/5 py-3 text-xs">
        <div className="flex justify-between items-center gap-2">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {t.ordersPage.card.orderId}
          </span>

          <span className="font-mono font-bold px-2 py-0.5 bg-slate-100 dark:bg-white/5 rounded text-slate-700 dark:text-slate-300 break-all">
            {order.id}
          </span>
        </div>

        <div className="flex justify-between items-center gap-2">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {t.ordersPage.card.placedOn}
          </span>

          <span className="font-medium text-slate-600 dark:text-slate-300 text-end">
            {order.date ||
              (order.createdAt
                ? new Date(order.createdAt).toLocaleDateString()
                : "-")}
          </span>
        </div>

        <div className="flex justify-between items-center gap-2">
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            {t.ordersPage.card.currentStatus}
          </span>

          {getStatusBadge(order.status, t)}
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center gap-2 pt-1">
        <span className="text-[10px] sm:text-xs text-slate-400 font-medium">
          {t.ordersPage.card.amountDue}
        </span>

        <span className="text-base sm:text-lg font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent break-all">
          {typeof order.total === "number"
            ? `$${order.total.toFixed(2)}`
            : order.total || "$0.00"}
        </span>
      </div>
    </div>
  );
}

export function OrdersEmptyState({ t }) {
  return (
    <div className="col-span-full py-12 sm:py-16 px-4 text-center border border-dashed border-slate-300 dark:border-white/10 rounded-2xl sm:rounded-[2.5rem] bg-white/30 dark:bg-slate-900/10">
      <ShoppingCart
        size={42}
        className="mx-auto text-slate-300 dark:text-slate-600 sm:w-12 sm:h-12"
      />

      <h3 className="mt-4 text-base font-bold">
        {t.ordersPage.empty.title}
      </h3>

      <p className="text-slate-400 dark:text-slate-500 text-xs mt-1 max-w-xs mx-auto">
        {t.ordersPage.empty.description}
      </p>
    </div>
  );
}

export default OrderCard;