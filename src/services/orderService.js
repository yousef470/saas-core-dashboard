import { notifyCustomerOrderStatusChanged } from "./notificationService";

const STORAGE_KEY = "orders";

export const getOrders = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse orders:", error);

    return [];
  }
};

export const saveOrders = (orders) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(orders)
  );
};

export const addOrder = (order) => {
  const orders = getOrders();

  const updated = [
    order,
    ...orders,
  ];

  saveOrders(updated);

  return updated;
};

export const updateOrder = (id, data) => {
  const orders = getOrders();

  // Find the existing order before updating it.
  const previousOrder = orders.find(
    (order) => String(order.id) === String(id)
  );

  // Preserve the existing order update behavior.
  const updated = orders.map((order) =>
    String(order.id) === String(id)
      ? {
          ...order,
          ...data,
        }
      : order
  );

  // Save the updated orders first.
  saveOrders(updated);

  /*
   * CUSTOMER NOTIFICATIONS
   *
   * Notify the customer only when the order status
   * actually changes.
   *
   * Editing other order fields must not generate
   * an order status notification.
   */
  const hasStatusUpdate =
    previousOrder &&
    Object.prototype.hasOwnProperty.call(data, "status");

  if (hasStatusUpdate) {
    const previousStatus = String(
      previousOrder.status || ""
    ).trim();

    const currentStatus = String(
      data.status ?? previousOrder.status ?? ""
    ).trim();

    const statusHasChanged =
      previousStatus.toLowerCase() !==
      currentStatus.toLowerCase();

    if (statusHasChanged) {
      try {
        const customer = previousOrder.customer || {};

        const userId =
          customer.accountUserId ||
          previousOrder.accountUserId ||
          null;

        const email =
          customer.email ||
          previousOrder.customerEmail ||
          previousOrder.email ||
          "";

        const orderId =
          previousOrder.orderId ||
          previousOrder.id ||
          id;

        const notificationResult =
          notifyCustomerOrderStatusChanged({
            userId,
            email,
            orderId,
            orderStatus: currentStatus,
            previousStatus,
          });

        if (!notificationResult) {
          console.warn(
            "[Order Notification] Status changed, but the customer notification was not created.",
            {
              orderId,
              userId,
              email,
              previousStatus,
              currentStatus,
            }
          );
        }
      } catch (error) {
        // A notification failure should not undo
        // the successfully saved order update.
        console.error(
          "[Order Notification] Failed to notify customer:",
          error
        );
      }
    }
  }

  return updated;
};

export const deleteOrder = (id) => {
  const updated = getOrders().filter(
    (order) => order.id !== id
  );

  saveOrders(updated);

  return updated;
};

export const clearOrders = () => {
  localStorage.removeItem(STORAGE_KEY);
};