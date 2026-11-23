import { createInvoiceHTML } from "./invoiceTemplate";

export function generateInvoice(order = {}) {
  const now = new Date();

  const invoice = {
    ...order,

    invoiceNumber:
      order.invoiceNumber ||
      order.invoiceId ||
      `INV-${Date.now()}`,

    orderId:
      order.orderId ||
      order.id ||
      `ORD-${Date.now()}`,

    transactionId:
      order.transactionId ||
      `TXN-${Math.random()
        .toString(36)
        .slice(2, 10)
        .toUpperCase()}`,

    issueDate: order.createdAt
      ? new Date(order.createdAt).toLocaleDateString()
      : now.toLocaleDateString(),

    issueTime: order.createdAt
      ? new Date(order.createdAt).toLocaleTimeString()
      : now.toLocaleTimeString(),

    subtotal: Number(order.subtotal) || 0,

    discount: Number(order.discount) || 0,

    total: Number(order.total) || 0,
  };

  invoice.html = createInvoiceHTML(invoice);

  return invoice;
}