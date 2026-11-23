import { useMemo, useState } from "react";
import {
  ShoppingBag,
  CheckCircle2,
  Clock3,
  XCircle,
  Eye,
  Search,
  Filter,
  Download,
  CreditCard,
  Receipt,
  CalendarDays,
  X,
  ExternalLink,
  Package,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getCustomerProductSales } from "../../services/customerProductSaleService";
import { generateInvoice } from "../../services/checkout/invoiceService";

export default function Orders() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const isArabic = lang === "ar";
  const userId = user?.id;

  const guestPortalData = isGuest ? user?.portalData || {} : {};

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const subscriptionOrders = useMemo(() => {
    if (isGuest) {
      return (guestPortalData.orders || [])
        .map((order) => ({
          ...order,
          type: "subscription",
        }))
        .sort((a, b) => {
          const dateA = new Date(a?.createdAt || a?.date || 0).getTime();
          const dateB = new Date(b?.createdAt || b?.date || 0).getTime();

          return dateB - dateA;
        });
    }

    const customerEmail = user?.email?.trim().toLowerCase();

    if (!customerEmail) {
      return [];
    }

    return getOrders()
      .filter(
        (order) => order?.customerEmail?.trim().toLowerCase() === customerEmail,
      )
      .map((order) => ({
        ...order,
        type: "subscription",
      }))
      .sort((a, b) => {
        const dateA = new Date(a?.createdAt || a?.date || 0).getTime();
        const dateB = new Date(b?.createdAt || b?.date || 0).getTime();

        return dateB - dateA;
      });
  }, [isGuest, guestPortalData.orders, user?.email]);

  const productSales = useMemo(() => {
    const sales = isGuest
      ? guestPortalData.productSales || []
      : userId
        ? getCustomerProductSales().filter(
            (sale) => String(sale?.customerId) === String(userId),
          )
        : [];

    return sales
      .map((sale) => ({
        ...sale,
        type: "product",
        orderId: sale?.id,
        id: sale?.id,
        status: sale?.status || "Completed",
        createdAt: sale?.soldAt,
      }))
      .sort((a, b) => {
        const dateA = new Date(a?.soldAt || 0).getTime();
        const dateB = new Date(b?.soldAt || 0).getTime();

        return dateB - dateA;
      });
  }, [isGuest, guestPortalData.productSales, userId]);

  const orders = useMemo(() => {
    return [...subscriptionOrders, ...productSales].sort((a, b) => {
      const dateA = new Date(
        a?.createdAt || a?.date || a?.soldAt || 0,
      ).getTime();

      const dateB = new Date(
        b?.createdAt || b?.date || b?.soldAt || 0,
      ).getTime();

      return dateB - dateA;
    });
  }, [subscriptionOrders, productSales]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !query ||
        String(order?.orderId || order?.id || "")
          .toLowerCase()
          .includes(query) ||
        String(order?.invoiceId || "")
          .toLowerCase()
          .includes(query) ||
        String(order?.plan || "")
          .toLowerCase()
          .includes(query) ||
        String(order?.productName || "")
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" || order?.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const stats = useMemo(() => {
    const completedOrders = orders.filter(
      (order) => order?.status === "Completed",
    );

    const pendingOrders = orders.filter((order) => order?.status === "Pending");

    const totalSpent = completedOrders.reduce(
      (sum, order) => sum + (Number(order?.total) || 0),
      0,
    );

    return {
      total: orders.length,
      completed: completedOrders.length,
      pending: pendingOrders.length,
      totalSpent,
    };
  }, [orders]);

  const formatDate = (value) => {
    if (!value) {
      return "-";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (value) => {
    if (!value) {
      return "-";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getStatus = (status) => {
    switch (status) {
      case "Completed":
        return {
          label: isArabic ? "مكتمل" : "Completed",
          className: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
          icon: CheckCircle2,
        };

      case "Pending":
        return {
          label: isArabic ? "قيد الانتظار" : "Pending",
          className: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
          icon: Clock3,
        };

      case "Cancelled":
        return {
          label: isArabic ? "ملغي" : "Cancelled",
          className: "text-red-600 bg-red-500/10 dark:text-red-400",
          icon: XCircle,
        };

      default:
        return {
          label: status || "-",
          className: "text-slate-600 bg-slate-500/10 dark:text-slate-400",
          icon: Clock3,
        };
    }
  };

  const formatTotal = (total) => {
    const value = Number(String(total ?? 0).replace("$", ""));

    return Number.isNaN(value) ? "$0.00" : `$${value.toFixed(2)}`;
  };

  const formatPaymentMethod = (method) => {
    if (!method) {
      return "-";
    }

    const normalized = String(method).toLowerCase();

    if (normalized === "card") {
      return isArabic ? "بطاقة ائتمانية" : "Card";
    }

    if (normalized === "paypal") {
      return "PayPal";
    }

    if (normalized === "wallet") {
      return isArabic ? "محفظة إلكترونية" : "Wallet";
    }

    if (normalized === "bitcoin") {
      return "Bitcoin";
    }

    if (normalized === "cash") {
      return isArabic ? "نقدي" : "Cash";
    }

    if (normalized === "bank_transfer") {
      return isArabic ? "تحويل بنكي" : "Bank Transfer";
    }

    return method;
  };

  const downloadInvoice = (order) => {
    if (!order || order?.type === "product") {
      return;
    }

    try {
      const invoice = generateInvoice(order);

      const blob = new Blob([invoice.html], {
        type: "text/html;charset=utf-8",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = `${invoice.invoiceNumber || "invoice"}.html`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to generate invoice:", error);
    }
  };

  const getTimeline = (order) => {
    if (order?.type === "product") {
      return [
        {
          title: isArabic ? "تم تسجيل عملية البيع" : "Sale Recorded",
          description: formatDateTime(order?.soldAt),
          completed: true,
        },
        {
          title: isArabic ? "تم تسجيل الدفع" : "Payment Recorded",
          description: formatPaymentMethod(order?.paymentMethod),
          completed: true,
        },
        {
          title: isArabic ? "تمت عملية الشراء" : "Purchase Completed",
          description: isArabic
            ? "تم تسجيل المنتج ضمن مشترياتك"
            : "The product was added to your purchase history",
          completed: true,
        },
      ];
    }

    const isCompleted = order?.status === "Completed";

    const isPending = order?.status === "Pending";

    const isCancelled = order?.status === "Cancelled";

    return [
      {
        title: isArabic ? "تم إنشاء الطلب" : "Order Placed",
        description: formatDateTime(order?.createdAt || order?.date),
        completed: true,
      },
      {
        title: isArabic ? "معالجة الدفع" : "Payment Processing",
        description: isPending
          ? isArabic
            ? "الدفع قيد المعالجة"
            : "Payment is being processed"
          : isArabic
            ? "تمت معالجة الدفع"
            : "Payment processed",
        completed: isCompleted || Boolean(order?.paidAt),
        active: isPending,
      },
      {
        title: isArabic ? "اكتمل الدفع" : "Payment Completed",
        description: isCompleted
          ? formatDateTime(order?.paidAt || order?.createdAt)
          : isCancelled
            ? isArabic
              ? "تم إلغاء الطلب"
              : "Order was cancelled"
            : isArabic
              ? "بانتظار إتمام الدفع"
              : "Waiting for payment",
        completed: isCompleted,
        active: isPending,
        cancelled: isCancelled,
      },
      {
        title: isArabic ? "تم تفعيل الاشتراك" : "Subscription Activated",
        description:
          order?.subscriptionStatus === "paid"
            ? isArabic
              ? "الاشتراك نشط"
              : "Subscription is active"
            : isArabic
              ? "غير نشط"
              : "Not active",
        completed: order?.subscriptionStatus === "paid",
      },
    ];
  };

  const renderStatusBadge = (order) => {
    const status = getStatus(order?.status);
    const StatusIcon = status.icon;

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
      >
        <StatusIcon size={14} />
        {status.label}
      </span>
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-7">
        {/* HEADER */}

        <div>
          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{
              color: "var(--text-main)",
            }}
          >
            {isArabic ? "طلباتي" : "My Orders"}
          </h1>

          <p
            className="mt-1.5 text-sm"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {isArabic
              ? "سجل عمليات الشراء والاشتراكات الخاصة بك"
              : "Your purchases and subscription history"}
          </p>
        </div>

        {/* STATS */}

        {orders.length > 0 && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <OrderStat
              icon={ShoppingBag}
              label={isArabic ? "إجمالي العمليات" : "Total Orders"}
              value={stats.total}
            />

            <OrderStat
              icon={CheckCircle2}
              label={isArabic ? "العمليات المكتملة" : "Completed"}
              value={stats.completed}
            />

            <OrderStat
              icon={Clock3}
              label={isArabic ? "قيد الانتظار" : "Pending"}
              value={stats.pending}
            />

            <OrderStat
              icon={Receipt}
              label={isArabic ? "إجمالي المدفوع" : "Total Spent"}
              value={formatTotal(stats.totalSpent)}
            />
          </div>
        )}

        {/* SEARCH & FILTER */}

        {orders.length > 0 && (
          <div
            className="flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center"
            style={{
              backgroundColor: "var(--bg-card)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.035)",
            }}
          >
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute top-1/2 -translate-y-1/2 start-4"
                style={{
                  color: "var(--text-muted)",
                }}
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  isArabic
                    ? "ابحث برقم الطلب أو الفاتورة أو الخطة أو المنتج..."
                    : "Search by order, invoice, plan or product..."
                }
                className="h-11 w-full rounded-xl bg-slate-100/70 ps-11 pe-4 text-sm outline-none transition-all placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800/60 dark:placeholder:text-slate-500"
                style={{
                  color: "var(--text-main)",
                }}
              />
            </div>

            <div className="relative sm:w-52">
              <Filter
                size={16}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5"
                style={{
                  color: "var(--text-muted)",
                }}
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-11 w-full appearance-none rounded-xl bg-slate-100/70 ps-10 pe-4 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800/60"
                style={{
                  color: "var(--text-main)",
                }}
              >
                <option value="All">
                  {isArabic ? "كل الحالات" : "All Statuses"}
                </option>

                <option value="Completed">
                  {isArabic ? "مكتمل" : "Completed"}
                </option>

                <option value="Pending">
                  {isArabic ? "قيد الانتظار" : "Pending"}
                </option>

                <option value="Cancelled">
                  {isArabic ? "ملغي" : "Cancelled"}
                </option>
              </select>
            </div>
          </div>
        )}

        {/* ORDERS */}

        <div
          className="overflow-hidden rounded-2xl"
          style={{
            backgroundColor: "var(--bg-card)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.045)",
          }}
        >
          {orders.length === 0 ? (
            <EmptyState isArabic={isArabic} />
          ) : filteredOrders.length === 0 ? (
            <div className="px-6 py-16 text-center sm:py-20">
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--primary-color) 9%, transparent)",
                  color: "var(--primary-color)",
                }}
              >
                <Search size={28} />
              </div>

              <h2
                className="mt-5 text-xl font-bold"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {isArabic ? "لم يتم العثور على عمليات" : "No orders found"}
              </h2>

              <p
                className="mx-auto mt-2 max-w-md text-sm"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {isArabic
                  ? "جرّب تغيير كلمة البحث أو الفلتر."
                  : "Try changing your search or filter."}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All");
                }}
                className="mt-6 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--primary-color)",
                }}
              >
                {isArabic ? "مسح الفلاتر" : "Clear Filters"}
              </button>
            </div>
          ) : (
            <>
              {/* DESKTOP */}

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full">
                  <thead>
                    <tr
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--bg-main) 45%, transparent)",
                      }}
                    >
                      <TableHeader>
                        {isArabic ? "العملية" : "Order"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic ? "المنتج / الخطة" : "Product / Plan"}
                      </TableHeader>

                      <TableHeader>{isArabic ? "التاريخ" : "Date"}</TableHeader>

                      <TableHeader>
                        {isArabic ? "الإجمالي" : "Total"}
                      </TableHeader>

                      <TableHeader>
                        {isArabic ? "الحالة" : "Status"}
                      </TableHeader>

                      <TableHeader align="end">
                        {isArabic ? "التفاصيل" : "Details"}
                      </TableHeader>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((order) => {
                      const isProductSale = order?.type === "product";

                      return (
                        <tr
                          key={`${order.type}-${order.id}`}
                          className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/20"
                        >
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                                style={{
                                  backgroundColor:
                                    "color-mix(in srgb, var(--primary-color) 9%, transparent)",
                                  color: "var(--primary-color)",
                                }}
                              >
                                {isProductSale ? (
                                  <Package size={17} />
                                ) : (
                                  <Receipt size={17} />
                                )}
                              </div>

                              <div>
                                <p
                                  className="font-semibold"
                                  style={{
                                    color: "var(--text-main)",
                                  }}
                                >
                                  {isProductSale
                                    ? isArabic
                                      ? "شراء منتج"
                                      : "Product Purchase"
                                    : order.orderId || order.id || "-"}
                                </p>

                                {!isProductSale && order.invoiceId && (
                                  <p
                                    className="mt-1 text-xs"
                                    style={{
                                      color: "var(--text-muted)",
                                    }}
                                  >
                                    {order.invoiceId}
                                  </p>
                                )}

                                {isProductSale && (
                                  <p
                                    className="mt-1 text-xs"
                                    style={{
                                      color: "var(--text-muted)",
                                    }}
                                  >
                                    {order.id}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-5">
                            <p
                              className="font-medium"
                              style={{
                                color: "var(--text-main)",
                              }}
                            >
                              {isProductSale
                                ? order.productName || "-"
                                : order.plan || "-"}
                            </p>

                            {isProductSale && (
                              <p
                                className="mt-1 text-xs"
                                style={{
                                  color: "var(--text-muted)",
                                }}
                              >
                                {isArabic
                                  ? `الكمية: ${order.quantity || 0}`
                                  : `Qty: ${order.quantity || 0}`}
                              </p>
                            )}
                          </td>

                          <td
                            className="px-6 py-5 text-sm"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            {formatDate(
                              order.createdAt || order.date || order.soldAt,
                            )}
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className="font-semibold"
                              style={{
                                color: "var(--text-main)",
                              }}
                            >
                              {formatTotal(order.total)}
                            </span>
                          </td>

                          <td className="px-6 py-5">
                            {renderStatusBadge(order)}
                          </td>

                          <td className="px-6 py-5 text-end">
                            <button
                              type="button"
                              onClick={() => setSelectedOrder(order)}
                              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                              style={{
                                color: "var(--primary-color)",
                              }}
                            >
                              <Eye size={16} />

                              {isArabic ? "عرض" : "View"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* MOBILE */}

              <div className="md:hidden">
                {filteredOrders.map((order) => {
                  const isProductSale = order?.type === "product";

                  return (
                    <div key={`${order.type}-${order.id}`} className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex min-w-0 items-start gap-3">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor:
                                "color-mix(in srgb, var(--primary-color) 9%, transparent)",
                              color: "var(--primary-color)",
                            }}
                          >
                            {isProductSale ? (
                              <Package size={17} />
                            ) : (
                              <Receipt size={17} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p
                              className="truncate font-semibold"
                              style={{
                                color: "var(--text-main)",
                              }}
                            >
                              {isProductSale
                                ? isArabic
                                  ? "شراء منتج"
                                  : "Product Purchase"
                                : order.orderId || order.id || "-"}
                            </p>

                            <p
                              className="mt-1 truncate text-sm"
                              style={{
                                color: "var(--text-muted)",
                              }}
                            >
                              {isProductSale
                                ? order.productName || "-"
                                : order.plan || "-"}
                            </p>
                          </div>
                        </div>

                        {renderStatusBadge(order)}
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div>
                          <p
                            className="text-xs"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            {isArabic ? "التاريخ" : "Date"}
                          </p>

                          <p
                            className="mt-1 text-sm font-medium"
                            style={{
                              color: "var(--text-main)",
                            }}
                          >
                            {formatDate(
                              order.createdAt || order.date || order.soldAt,
                            )}
                          </p>
                        </div>

                        <div>
                          <p
                            className="text-xs"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            {isArabic ? "الإجمالي" : "Total"}
                          </p>

                          <p
                            className="mt-1 text-sm font-semibold"
                            style={{
                              color: "var(--text-main)",
                            }}
                          >
                            {formatTotal(order.total)}
                          </p>
                        </div>
                      </div>

                      {isProductSale && (
                        <div className="mt-4 grid grid-cols-2 gap-4">
                          <div>
                            <p
                              className="text-xs"
                              style={{
                                color: "var(--text-muted)",
                              }}
                            >
                              {isArabic ? "الكمية" : "Quantity"}
                            </p>

                            <p
                              className="mt-1 text-sm font-medium"
                              style={{
                                color: "var(--text-main)",
                              }}
                            >
                              {order.quantity || 0}
                            </p>
                          </div>

                          <div>
                            <p
                              className="text-xs"
                              style={{
                                color: "var(--text-muted)",
                              }}
                            >
                              {isArabic ? "طريقة الدفع" : "Payment"}
                            </p>

                            <p
                              className="mt-1 text-sm font-medium"
                              style={{
                                color: "var(--text-main)",
                              }}
                            >
                              {formatPaymentMethod(order.paymentMethod)}
                            </p>
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-90"
                        style={{
                          backgroundColor:
                            "color-mix(in srgb, var(--primary-color) 8%, transparent)",
                          color: "var(--primary-color)",
                        }}
                      >
                        <Eye size={16} />

                        {isArabic ? "عرض التفاصيل" : "View Details"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ORDER DETAILS MODAL */}

      {selectedOrder &&
        (selectedOrder.type === "product" ? (
          <ProductSaleDetailsModal
            sale={selectedOrder}
            isArabic={isArabic}
            onClose={() => setSelectedOrder(null)}
            formatDate={formatDate}
            formatDateTime={formatDateTime}
            formatTotal={formatTotal}
            formatPaymentMethod={formatPaymentMethod}
            getStatus={getStatus}
            getTimeline={getTimeline}
          />
        ) : (
          <OrderDetailsModal
            order={selectedOrder}
            isArabic={isArabic}
            onClose={() => setSelectedOrder(null)}
            onDownloadInvoice={() => downloadInvoice(selectedOrder)}
            formatDate={formatDate}
            formatDateTime={formatDateTime}
            formatTotal={formatTotal}
            formatPaymentMethod={formatPaymentMethod}
            getStatus={getStatus}
            getTimeline={getTimeline}
          />
        ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STAT */
/* -------------------------------------------------------------------------- */

function OrderStat({ icon: Icon, label, value }) {
  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.035)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--primary-color) 9%, transparent)",
            color: "var(--primary-color)",
          }}
        >
          <Icon size={19} />
        </div>

        <div className="min-w-0">
          <p
            className="truncate text-xs font-medium"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {label}
          </p>

          <p
            className="mt-0.5 text-lg font-bold"
            style={{
              color: "var(--text-main)",
            }}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* TABLE HEADER */
/* -------------------------------------------------------------------------- */

function TableHeader({ children, align = "start" }) {
  return (
    <th
      className={`px-6 py-4 text-${align} text-xs font-semibold`}
      style={{
        color: "var(--text-muted)",
      }}
    >
      {children}
    </th>
  );
}

/* -------------------------------------------------------------------------- */
/* EMPTY STATE */
/* -------------------------------------------------------------------------- */

function EmptyState({ isArabic }) {
  return (
    <div className="px-6 py-16 text-center sm:py-20">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--primary-color) 9%, transparent)",
          color: "var(--primary-color)",
        }}
      >
        <ShoppingBag size={30} />
      </div>

      <h2
        className="mt-5 text-xl font-bold"
        style={{
          color: "var(--text-main)",
        }}
      >
        {isArabic ? "لا توجد طلبات حتى الآن" : "No orders yet"}
      </h2>

      <p
        className="mx-auto mt-2 max-w-md text-sm"
        style={{
          color: "var(--text-muted)",
        }}
      >
        {isArabic
          ? "عند إتمام عملية شراء، ستظهر تفاصيل الطلب هنا."
          : "Your purchases will appear here."}
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90"
        style={{
          backgroundColor: "var(--primary-color)",
        }}
      >
        {isArabic ? "تصفح الخطط" : "Browse Plans"}
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PRODUCT SALE DETAILS MODAL */
/* -------------------------------------------------------------------------- */

function ProductSaleDetailsModal({
  sale,
  isArabic,
  onClose,
  formatDate,
  formatDateTime,
  formatTotal,
  formatPaymentMethod,
  getStatus,
  getTimeline,
}) {
  const status = getStatus(sale?.status);
  const StatusIcon = status.icon;
  const timeline = getTimeline(sale);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
        style={{
          backgroundColor: "var(--bg-card)",
          color: "var(--text-main)",
        }}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between gap-4 px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p
              className="text-xs font-medium"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {isArabic ? "تفاصيل شراء المنتج" : "Product Purchase Details"}
            </p>

            <h2 className="mt-1 truncate text-xl font-bold sm:text-2xl">
              {sale?.productName || "-"}
            </h2>

            <div className="mt-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
              >
                <StatusIcon size={14} />
                {status.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            style={{
              color: "var(--text-muted)",
            }}
            aria-label={isArabic ? "إغلاق" : "Close"}
          >
            <X size={19} />
          </button>
        </div>

        <div className="max-h-[calc(92vh-110px)] overflow-y-auto px-5 pb-6 sm:px-7">
          <div className="space-y-6">
            {/* PRODUCT SUMMARY */}

            <section
              className="rounded-2xl p-5"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--bg-main) 55%, transparent)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                    color: "var(--primary-color)",
                  }}
                >
                  <Package size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs"
                    style={{
                      color: "var(--text-muted)",
                    }}
                  >
                    {isArabic ? "المنتج" : "Product"}
                  </p>

                  <p className="mt-1 text-lg font-bold">
                    {sale?.productName || "-"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                    <span
                      style={{
                        color: "var(--text-muted)",
                      }}
                    >
                      {isArabic ? "تاريخ الشراء:" : "Purchase Date:"}{" "}
                      <strong
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {formatDate(sale?.soldAt)}
                      </strong>
                    </span>

                    <span
                      style={{
                        color: "var(--text-muted)",
                      }}
                    >
                      {isArabic ? "الكمية:" : "Quantity:"}{" "}
                      <strong
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {sale?.quantity || 0}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* PAYMENT DETAILS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <CreditCard
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات الدفع" : "Payment Details"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "طريقة الدفع" : "Payment Method"}
                  value={formatPaymentMethod(sale?.paymentMethod)}
                />

                <DetailItem
                  label={isArabic ? "حالة الدفع" : "Payment Status"}
                  value={isArabic ? "مدفوع" : "Paid"}
                />

                <DetailItem
                  label={isArabic ? "تاريخ الدفع" : "Payment Date"}
                  value={formatDateTime(sale?.soldAt)}
                />

                <DetailItem
                  label={isArabic ? "رقم العملية" : "Sale ID"}
                  value={sale?.id || "-"}
                />
              </div>
            </section>

            {/* AMOUNTS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <Receipt
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "ملخص المبلغ" : "Amount Summary"}
                </h3>
              </div>

              <div
                className="rounded-2xl p-5"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--bg-main) 55%, transparent)",
                }}
              >
                <AmountRow
                  label={isArabic ? "سعر الوحدة" : "Unit Price"}
                  value={formatTotal(sale?.unitPrice)}
                />

                <AmountRow
                  label={isArabic ? "الكمية" : "Quantity"}
                  value={sale?.quantity || 0}
                />

                <div
                  className="my-3 h-px"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--text-muted) 12%, transparent)",
                  }}
                />

                <AmountRow
                  label={isArabic ? "الإجمالي" : "Total"}
                  value={formatTotal(sale?.total)}
                  strong
                />
              </div>
            </section>

            {/* SALE INFORMATION */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <FileText
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات العملية" : "Sale Information"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "اسم المنتج" : "Product"}
                  value={sale?.productName || "-"}
                />

                <DetailItem
                  label={isArabic ? "الكمية" : "Quantity"}
                  value={sale?.quantity || 0}
                />

                <DetailItem
                  label={isArabic ? "البريد الإلكتروني" : "Customer Email"}
                  value={sale?.customerEmail || "-"}
                />

                <DetailItem
                  label={isArabic ? "معرف العملية" : "Sale ID"}
                  value={sale?.id || "-"}
                />
              </div>

              {sale?.notes && (
                <div
                  className="mt-3 rounded-xl px-4 py-3"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--bg-main) 55%, transparent)",
                  }}
                >
                  <p
                    className="text-xs"
                    style={{
                      color: "var(--text-muted)",
                    }}
                  >
                    {isArabic ? "ملاحظات" : "Notes"}
                  </p>

                  <p
                    className="mt-1 text-sm font-medium"
                    style={{
                      color: "var(--text-main)",
                    }}
                  >
                    {sale.notes}
                  </p>
                </div>
              )}
            </section>

            {/* TIMELINE */}

            <section>
              <div className="mb-4 flex items-center gap-2">
                <Clock3
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "حالة العملية" : "Purchase Status"}
                </h3>
              </div>

              <div className="space-y-0">
                {timeline.map((item, index) => (
                  <TimelineItem
                    key={`${item.title}-${index}`}
                    item={item}
                    isLast={index === timeline.length - 1}
                  />
                ))}
              </div>
            </section>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                style={{
                  color: "var(--primary-color)",
                }}
              >
                <X size={17} />

                {isArabic ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ORDER DETAILS MODAL */
/* -------------------------------------------------------------------------- */

function OrderDetailsModal({
  order,
  isArabic,
  onClose,
  onDownloadInvoice,
  formatDate,
  formatDateTime,
  formatTotal,
  formatPaymentMethod,
  getStatus,
  getTimeline,
}) {
  const status = getStatus(order?.status);
  const StatusIcon = status.icon;
  const timeline = getTimeline(order);

  const isSubscriptionActive = order?.subscriptionStatus === "paid";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
        style={{
          backgroundColor: "var(--bg-card)",
          color: "var(--text-main)",
        }}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p
              className="text-xs font-medium"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {isArabic ? "تفاصيل الطلب" : "Order Details"}
            </p>

            <h2 className="mt-1 truncate text-xl font-bold sm:text-2xl">
              {order?.orderId || order?.id || "-"}
            </h2>

            <div className="mt-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
              >
                <StatusIcon size={14} />
                {status.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            style={{
              color: "var(--text-muted)",
            }}
            aria-label={isArabic ? "إغلاق" : "Close"}
          >
            <X size={19} />
          </button>
        </div>

        <div className="max-h-[calc(92vh-110px)] overflow-y-auto px-5 pb-6 sm:px-7">
          <div className="space-y-6">
            {/* ORDER SUMMARY */}

            <section
              className="rounded-2xl p-5"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--bg-main) 55%, transparent)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--primary-color) 10%, transparent)",
                    color: "var(--primary-color)",
                  }}
                >
                  <Receipt size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs"
                    style={{
                      color: "var(--text-muted)",
                    }}
                  >
                    {isArabic ? "الخطة" : "Plan"}
                  </p>

                  <p className="mt-1 text-lg font-bold">{order?.plan || "-"}</p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                    <span
                      style={{
                        color: "var(--text-muted)",
                      }}
                    >
                      {isArabic ? "تاريخ الطلب:" : "Order Date:"}{" "}
                      <strong
                        style={{
                          color: "var(--text-main)",
                        }}
                      >
                        {formatDate(order?.createdAt || order?.date)}
                      </strong>
                    </span>

                    {order?.planId && (
                      <span
                        style={{
                          color: "var(--text-muted)",
                        }}
                      >
                        {isArabic ? "معرف الخطة:" : "Plan ID:"}{" "}
                        <strong
                          style={{
                            color: "var(--text-main)",
                          }}
                        >
                          {order.planId}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* PAYMENT / ORDER INFO */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <CreditCard
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات الدفع" : "Payment Details"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "طريقة الدفع" : "Payment Method"}
                  value={formatPaymentMethod(order?.paymentMethod)}
                />

                <DetailItem
                  label={isArabic ? "حالة الدفع" : "Payment Status"}
                  value={
                    order?.subscriptionStatus === "paid"
                      ? isArabic
                        ? "مدفوع"
                        : "Paid"
                      : order?.status || "-"
                  }
                />

                <DetailItem
                  label={isArabic ? "رقم المعاملة" : "Transaction ID"}
                  value={order?.transactionId || "-"}
                />

                <DetailItem
                  label={isArabic ? "تاريخ الدفع" : "Payment Date"}
                  value={formatDateTime(order?.paidAt || order?.createdAt)}
                />
              </div>
            </section>

            {/* AMOUNTS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <Receipt
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "ملخص المبلغ" : "Amount Summary"}
                </h3>
              </div>

              <div
                className="rounded-2xl p-5"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--bg-main) 55%, transparent)",
                }}
              >
                <AmountRow
                  label={isArabic ? "المبلغ الأساسي" : "Subtotal"}
                  value={formatTotal(order?.subtotal)}
                />

                <AmountRow
                  label={isArabic ? "الخصم" : "Discount"}
                  value={`-${formatTotal(order?.discount)}`}
                  muted
                />

                <div
                  className="my-3 h-px"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--text-muted) 12%, transparent)",
                  }}
                />

                <AmountRow
                  label={isArabic ? "الإجمالي" : "Total"}
                  value={formatTotal(order?.total)}
                  strong
                />
              </div>
            </section>

            {/* IDENTIFIERS */}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <CalendarDays
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "معلومات الطلب" : "Order Information"}
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DetailItem
                  label={isArabic ? "رقم الطلب" : "Order ID"}
                  value={order?.orderId || order?.id || "-"}
                />

                <DetailItem
                  label={isArabic ? "رقم الفاتورة" : "Invoice ID"}
                  value={order?.invoiceId || "-"}
                />

                <DetailItem
                  label={isArabic ? "البريد الإلكتروني" : "Customer Email"}
                  value={order?.customerEmail || order?.customer?.email || "-"}
                />

                <DetailItem
                  label={isArabic ? "حالة الاشتراك" : "Subscription Status"}
                  value={
                    isSubscriptionActive
                      ? isArabic
                        ? "نشط"
                        : "Active"
                      : isArabic
                        ? "غير نشط"
                        : "Inactive"
                  }
                />
              </div>
            </section>

            {/* TIMELINE */}

            <section>
              <div className="mb-4 flex items-center gap-2">
                <Clock3
                  size={17}
                  style={{
                    color: "var(--primary-color)",
                  }}
                />

                <h3 className="font-bold">
                  {isArabic ? "حالة الطلب" : "Order Status"}
                </h3>
              </div>

              <div className="space-y-0">
                {timeline.map((item, index) => (
                  <TimelineItem
                    key={`${item.title}-${index}`}
                    item={item}
                    isLast={index === timeline.length - 1}
                  />
                ))}
              </div>
            </section>

            {/* ACTIONS */}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:justify-end">
              {isSubscriptionActive && (
                <Link
                  to="/portal/subscription"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                  style={{
                    color: "var(--primary-color)",
                  }}
                >
                  <ExternalLink size={16} />

                  {isArabic ? "عرض الاشتراك" : "View Subscription"}
                </Link>
              )}

              <button
                type="button"
                onClick={onDownloadInvoice}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--primary-color)",
                }}
              >
                <Download size={17} />

                {isArabic ? "تحميل الفاتورة" : "Download Invoice"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DETAIL ITEM */
/* -------------------------------------------------------------------------- */

function DetailItem({ label, value }) {
  return (
    <div
      className="rounded-xl px-4 py-3"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-main) 55%, transparent)",
      }}
    >
      <p
        className="text-xs"
        style={{
          color: "var(--text-muted)",
        }}
      >
        {label}
      </p>

      <p
        className="mt-1 break-all text-sm font-semibold"
        style={{
          color: "var(--text-main)",
        }}
      >
        {value}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* AMOUNT ROW */
/* -------------------------------------------------------------------------- */

function AmountRow({ label, value, muted = false, strong = false }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span
        className={strong ? "text-sm font-bold" : "text-sm"}
        style={{
          color: muted ? "var(--text-muted)" : "var(--text-main)",
        }}
      >
        {label}
      </span>

      <span
        className={strong ? "text-base font-bold" : "text-sm font-semibold"}
        style={{
          color: strong ? "var(--primary-color)" : "var(--text-main)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* TIMELINE ITEM */
/* -------------------------------------------------------------------------- */

function TimelineItem({ item, isLast }) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: item.cancelled
              ? "color-mix(in srgb, #ef4444 10%, transparent)"
              : item.completed
                ? "color-mix(in srgb, var(--primary-color) 12%, transparent)"
                : "color-mix(in srgb, var(--text-muted) 8%, transparent)",
            color: item.cancelled
              ? "#ef4444"
              : item.completed
                ? "var(--primary-color)"
                : "var(--text-muted)",
          }}
        >
          {item.cancelled ? (
            <XCircle size={16} />
          ) : item.completed ? (
            <CheckCircle2 size={16} />
          ) : (
            <Clock3 size={16} />
          )}
        </div>

        {!isLast && (
          <div
            className="my-1 min-h-7 w-px"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--text-muted) 14%, transparent)",
            }}
          />
        )}
      </div>

      <div className="pb-5">
        <p className="text-sm font-semibold">{item.title}</p>

        <p
          className="mt-1 text-xs"
          style={{
            color: "var(--text-muted)",
          }}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}
