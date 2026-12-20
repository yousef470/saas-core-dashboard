import { useMemo, useState } from "react";

import {
  ShoppingBag,
  CheckCircle2,
  Clock3,
  Receipt,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import { getOrders } from "../../services/orderService";
import { getCustomerProductSales } from "../../services/customerProductSaleService";
import { generateInvoice } from "../../services/checkout/invoiceService";

import { OrderStat } from "../../components/portal/Orders/OrdersUI";

import OrdersList from "../../components/portal/Orders/OrdersList";

import OrderDetailsModal from "../../components/portal/Orders/OrderDetailsModal";

import ProductSaleDetailsModal from "../../components/portal/Orders/ProductSaleDetailsModal";

export default function Orders() {
  const { user, isGuest } = useAuth();
  const { lang } = useTheme();

  const isArabic = lang === "ar";
  const userId = user?.id;

  const guestPortalData = isGuest ? user?.portalData || {} : {};

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // SUBSCRIPTION ORDERS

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

    if (!customerEmail) return [];

    return getOrders()
      .filter(
        (order) =>
          order?.customerEmail?.trim().toLowerCase() === customerEmail,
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

  // PRODUCT SALES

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

  // COMBINED ORDERS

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

  // FILTERED ORDERS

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

  // STATISTICS

  const stats = useMemo(() => {
    const completedOrders = orders.filter(
      (order) => order?.status === "Completed",
    );

    const pendingOrders = orders.filter(
      (order) => order?.status === "Pending",
    );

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

  // FORMATTING

  const formatDate = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const formatTotal = (total) => {
    const value = Number(String(total ?? 0).replace("$", ""));

    return Number.isNaN(value) ? "$0.00" : `$${value.toFixed(2)}`;
  };

  const formatPaymentMethod = (method) => {
    if (!method) return "-";

    const normalized = String(method).toLowerCase();

    if (normalized === "card") {
      return isArabic ? "بطاقة ائتمانية" : "Card";
    }

    if (normalized === "paypal") return "PayPal";

    if (normalized === "wallet") {
      return isArabic ? "محفظة إلكترونية" : "Wallet";
    }

    if (normalized === "bitcoin") return "Bitcoin";

    if (normalized === "cash") {
      return isArabic ? "نقدي" : "Cash";
    }

    if (normalized === "bank_transfer") {
      return isArabic ? "تحويل بنكي" : "Bank Transfer";
    }

    return method;
  };

  // STATUS

  const getStatus = (status) => {
    switch (status) {
      case "Completed":
        return {
          label: isArabic ? "مكتمل" : "Completed",
          className:
            "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
          icon: CheckCircle2,
        };

      case "Pending":
        return {
          label: isArabic ? "قيد الانتظار" : "Pending",
          className:
            "text-amber-600 bg-amber-500/10 dark:text-amber-400",
          icon: Clock3,
        };

      case "Cancelled":
        return {
          label: isArabic ? "ملغي" : "Cancelled",
          className: "text-red-600 bg-red-500/10 dark:text-red-400",
          icon: ShoppingBag,
        };

      default:
        return {
          label: status || "-",
          className:
            "text-slate-600 bg-slate-500/10 dark:text-slate-400",
          icon: Clock3,
        };
    }
  };

  // INVOICE DOWNLOAD

  const downloadInvoice = (order) => {
    if (!order || order?.type === "product") return;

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

  // TIMELINE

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

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-7">
        {/* HEADER */}

        <div>
          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-main)" }}
          >
            {isArabic ? "طلباتي" : "My Orders"}
          </h1>

          <p
            className="mt-1.5 text-sm"
            style={{ color: "var(--text-muted)" }}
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

        {/* ORDERS LIST */}

        <OrdersList
          orders={orders}
          filteredOrders={filteredOrders}
          isArabic={isArabic}
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          formatDate={formatDate}
          formatTotal={formatTotal}
          formatPaymentMethod={formatPaymentMethod}
          getStatus={getStatus}
          onSelectOrder={setSelectedOrder}
        />
      </div>

      {/* DETAILS MODALS */}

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