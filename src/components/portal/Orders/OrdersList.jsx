import {
  Eye,
  Package,
  Receipt,
  Search,
} from "lucide-react";

import {
  EmptyState,
  TableHeader,
  StatusBadge,
} from "./OrdersUI";

export default function OrdersList({
  orders,
  filteredOrders,
  isArabic,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  formatDate,
  formatTotal,
  formatPaymentMethod,
  getStatus,
  onSelectOrder,
}) {
  return (
    <div className="space-y-4">
      {orders.length > 0 && (
        <div
          className="flex min-w-0 flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center"
          style={{
            backgroundColor: "var(--bg-card)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.035)",
          }}
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute start-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-muted)" }}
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
              style={{ color: "var(--text-main)" }}
            />
          </div>

          <div className="relative w-full sm:w-52">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full appearance-none rounded-xl bg-slate-100/70 px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800/60"
              style={{ color: "var(--text-main)" }}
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
              style={{ color: "var(--text-main)" }}
            >
              {isArabic ? "لم يتم العثور على عمليات" : "No orders found"}
            </h2>

            <p
              className="mx-auto mt-2 max-w-md text-sm"
              style={{ color: "var(--text-muted)" }}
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
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              {isArabic ? "مسح الفلاتر" : "Clear Filters"}
            </button>
          </div>
        ) : (
          <>
            {/* DESKTOP */}

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px]">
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

                    <TableHeader>
                      {isArabic ? "التاريخ" : "Date"}
                    </TableHeader>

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

                            <div className="min-w-0">
                              <p
                                className="font-semibold"
                                style={{ color: "var(--text-main)" }}
                              >
                                {isProductSale
                                  ? isArabic
                                    ? "شراء منتج"
                                    : "Product Purchase"
                                  : order.orderId || order.id || "-"}
                              </p>

                              <p
                                className="mt-1 text-xs"
                                style={{ color: "var(--text-muted)" }}
                              >
                                {isProductSale
                                  ? order.id
                                  : order.invoiceId || ""}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <p
                            className="font-medium"
                            style={{ color: "var(--text-main)" }}
                          >
                            {isProductSale
                              ? order.productName || "-"
                              : order.plan || "-"}
                          </p>

                          {isProductSale && (
                            <p
                              className="mt-1 text-xs"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {isArabic
                                ? `الكمية: ${order.quantity || 0}`
                                : `Qty: ${order.quantity || 0}`}
                            </p>
                          )}
                        </td>

                        <td
                          className="px-6 py-5 text-sm"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {formatDate(
                            order.createdAt || order.date || order.soldAt,
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className="font-semibold"
                            style={{ color: "var(--text-main)" }}
                          >
                            {formatTotal(order.total)}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <StatusBadge
                            order={order}
                            getStatus={getStatus}
                          />
                        </td>

                        <td className="px-6 py-5 text-end">
                          <button
                            type="button"
                            onClick={() => onSelectOrder(order)}
                            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                            style={{ color: "var(--primary-color)" }}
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

            <div className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
              {filteredOrders.map((order) => {
                const isProductSale = order?.type === "product";

                return (
                  <div
                    key={`${order.type}-${order.id}`}
                    className="min-w-0 p-5"
                  >
                    <div className="flex min-w-0 items-start justify-between gap-3">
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
                            style={{ color: "var(--text-main)" }}
                          >
                            {isProductSale
                              ? isArabic
                                ? "شراء منتج"
                                : "Product Purchase"
                              : order.orderId || order.id || "-"}
                          </p>

                          <p
                            className="mt-1 truncate text-sm"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {isProductSale
                              ? order.productName || "-"
                              : order.plan || "-"}
                          </p>
                        </div>
                      </div>

                      <StatusBadge
                        order={order}
                        getStatus={getStatus}
                      />
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <div>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {isArabic ? "التاريخ" : "Date"}
                        </p>

                        <p
                          className="mt-1 text-sm font-medium"
                          style={{ color: "var(--text-main)" }}
                        >
                          {formatDate(
                            order.createdAt || order.date || order.soldAt,
                          )}
                        </p>
                      </div>

                      <div>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {isArabic ? "الإجمالي" : "Total"}
                        </p>

                        <p
                          className="mt-1 text-sm font-semibold"
                          style={{ color: "var(--text-main)" }}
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
                            style={{ color: "var(--text-muted)" }}
                          >
                            {isArabic ? "الكمية" : "Quantity"}
                          </p>

                          <p
                            className="mt-1 text-sm font-medium"
                            style={{ color: "var(--text-main)" }}
                          >
                            {order.quantity || 0}
                          </p>
                        </div>

                        <div>
                          <p
                            className="text-xs"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {isArabic ? "طريقة الدفع" : "Payment"}
                          </p>

                          <p
                            className="mt-1 break-words text-sm font-medium"
                            style={{ color: "var(--text-main)" }}
                          >
                            {formatPaymentMethod(order.paymentMethod)}
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectOrder(order)}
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
  );
}