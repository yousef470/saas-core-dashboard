import { getOrders } from "./orderService";

const WITHDRAWALS_STORAGE_KEY = "saas_withdrawals";

/* =========================
   Existing Billing Logic
========================= */

export const getSubscriptions = () => {
  return getOrders().filter(
    (order) =>
      order.subscriptionStatus === "paid" && order.status === "Completed",
  );
};

export const getSubscriptionRevenue = () => {
  return getSubscriptions().reduce(
    (sum, order) => sum + Number(order.subscriptionPrice || order.total || 0),
    0,
  );
};

export const getInvoices = () => {
  return getSubscriptions().map((order) => ({
    id: order.invoiceId,
    invoiceId: order.invoiceId,

    orderId: order.orderId || order.id,

    transactionId: order.transactionId,

    customer: order.customer?.fullName || order.customerName || "-",

    email: order.customer?.email || order.customerEmail || "-",

    amount: Number(order.subscriptionPrice || order.total || 0),

    method: order.paymentMethod,

    date: order.paidAt || order.createdAt,

    status: order.subscriptionStatus,
  }));
};

/* =========================
   Withdrawals
========================= */

export const getWithdrawals = () => {
  const saved = localStorage.getItem(WITHDRAWALS_STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse withdrawals:", error);
    return [];
  }
};

export const saveWithdrawals = (withdrawals) => {
  localStorage.setItem(WITHDRAWALS_STORAGE_KEY, JSON.stringify(withdrawals));

  window.dispatchEvent(new Event("billing:withdrawals-updated"));

  return withdrawals;
};

export const addWithdrawal = (withdrawal) => {
  const withdrawals = getWithdrawals();

  const newWithdrawal = {
    id: withdrawal?.id || `WD-${Date.now()}`,

    referenceId: withdrawal?.referenceId || `WD-${Date.now()}`,

    amount: Number(withdrawal?.amount) || 0,

    method: withdrawal?.method || "merchant-account",

    status: withdrawal?.status || "Completed",

    date: withdrawal?.date || new Date().toISOString(),

    createdAt: withdrawal?.createdAt || new Date().toISOString(),
  };

  const updated = [newWithdrawal, ...withdrawals];

  saveWithdrawals(updated);

  return newWithdrawal;
};

export const getTotalWithdrawals = () => {
  return getWithdrawals()
    .filter((withdrawal) => withdrawal.status === "Completed")
    .reduce((sum, withdrawal) => sum + Number(withdrawal.amount || 0), 0);
};

/* =========================
   Testing / Demo Helpers
========================= */

export const clearWithdrawals = () => {
  localStorage.removeItem(WITHDRAWALS_STORAGE_KEY);

  window.dispatchEvent(new Event("billing:withdrawals-updated"));
};
