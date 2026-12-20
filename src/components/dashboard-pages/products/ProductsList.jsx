import {
  Package,
  User,
  Eye,
  Pencil,
  Trash2,
  MoreVertical,
} from "lucide-react";

export default function ProductsList({
  products,
  t,
  getCustomerInitial,
  setSelectedProduct,
  handleEditProduct,
  setProductToDelete,
  toggleActionMenu,
}) {
  return (
    <div className="min-w-0">
      {/* ================= MOBILE ================= */}

      <div className="grid grid-cols-1 gap-3 md:hidden">
        {products.length === 0 ? (
          <div className="py-16 px-4 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Package
              size={40}
              className="text-slate-300 dark:text-slate-700 mb-3 mx-auto"
            />

            <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200">
              {t.productsPage.empty.title}
            </h3>
          </div>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Product Header */}
              <div className="p-3 sm:p-4">
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={product.image}
                    alt={product.name || ""}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                          {product.name}
                        </h3>

                        <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1 break-all">
                          ID #{product.id}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 inline-flex items-center px-2 py-1 rounded-full text-[9px] sm:text-[10px] font-semibold ${
                          product.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                        }`}
                      >
                        {product.status === "Active"
                          ? t.productsPage.status.active
                          : t.productsPage.status.outOfStock}
                      </span>
                    </div>

                    <div className="mt-2">
                      <span className="inline-flex max-w-full px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {product.category || "-"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Customer */}
                {product.customerId ? (
                  <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-sm shrink-0">
                      {getCustomerInitial(product)}
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                        Customer
                      </p>

                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                        {product.customerName || "Customer"}
                      </p>

                      {product.customerEmail && (
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">
                          {product.customerEmail}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                    <User size={14} />
                    No customer assigned
                  </div>
                )}
              </div>

              {/* Product Metrics */}
              <div className="grid grid-cols-3 border-t border-slate-100 dark:border-slate-800">
                <div className="p-3 min-w-0">
                  <p className="text-[9px] sm:text-[10px] uppercase text-slate-400 font-medium">
                    {t.productsPage.mobile.price}
                  </p>

                  <p className="font-bold text-sm mt-1 text-slate-900 dark:text-white truncate">
                    {product.price}
                  </p>
                </div>

                <div className="p-3 min-w-0 border-x border-slate-100 dark:border-slate-800">
                  <p className="text-[9px] sm:text-[10px] uppercase text-slate-400 font-medium">
                    {t.productsPage.mobile.stock}
                  </p>

                  <p className="font-semibold text-sm mt-1 text-slate-700 dark:text-slate-200">
                    {product.stock}
                  </p>
                </div>

                <div className="p-3 min-w-0">
                  <p className="text-[9px] sm:text-[10px] uppercase text-slate-400 font-medium">
                    Updated
                  </p>

                  <p className="font-medium text-[10px] sm:text-xs mt-1 text-slate-600 dark:text-slate-300 truncate">
                    {product.updated || "-"}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="min-w-0 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[10px] sm:text-xs font-medium transition flex items-center justify-center gap-1"
                >
                  <Eye size={14} />
                  <span>{t.productsPage.buttons.view}</span>
                </button>

                <button
                  onClick={() => handleEditProduct(product)}
                  className="min-w-0 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 text-[10px] sm:text-xs font-medium transition flex items-center justify-center gap-1"
                >
                  <Pencil size={14} />
                  <span>{t.productsPage.buttons.edit}</span>
                </button>

                <button
                  onClick={() => setProductToDelete(product)}
                  className="min-w-0 h-9 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-[10px] sm:text-xs font-medium transition flex items-center justify-center gap-1"
                >
                  <Trash2 size={14} />
                  <span>{t.productsPage.buttons.delete}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ================= DESKTOP ================= */}

      <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <div className="overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[950px] border-collapse text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
              <tr>
                {[
                  t.productsPage.table.product,
                  t.productsPage.table.category,
                  "Customer",
                  t.productsPage.table.price,
                  t.productsPage.table.stock,
                  t.productsPage.table.status,
                  t.productsPage.table.updated,
                  t.productsPage.table.actions,
                ].map((heading, index) => (
                  <th
                    key={index}
                    className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-20 text-center">
                    <Package
                      size={40}
                      className="text-slate-300 dark:text-slate-700 mb-3 mx-auto"
                    />

                    <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-200">
                      {t.productsPage.empty.title}
                    </h3>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product.id}
                    className="group hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    {/* Product */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3 min-w-[190px]">
                        <img
                          src={product.image}
                          alt={product.name || ""}
                          className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />

                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm text-slate-900 dark:text-white truncate max-w-[170px]">
                            {product.name}
                          </h3>

                          <p className="text-[11px] text-slate-400 mt-0.5">
                            ID #{product.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="inline-flex max-w-[150px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                        {product.category || "-"}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-5 py-4">
                      {product.customerId ? (
                        <div className="flex items-center gap-2.5 min-w-[160px]">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-semibold shrink-0">
                            {getCustomerInitial(product)}
                          </div>

                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[140px]">
                              {product.customerName || "Customer"}
                            </p>

                            {product.customerEmail && (
                              <p className="text-[10px] text-slate-400 truncate max-w-[140px] mt-0.5">
                                {product.customerEmail}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <User size={13} />-
                        </span>
                      )}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="font-semibold text-sm text-slate-900 dark:text-white">
                        {product.price}
                      </span>
                    </td>

                    {/* Stock */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            Number(product.stock) > 0
                              ? "bg-emerald-500"
                              : "bg-red-500"
                          }`}
                        />

                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {product.stock}
                        </span>

                        <span className="text-[10px] text-slate-400">
                          {t.productsPage.table.items}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          product.status === "Active"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            product.status === "Active"
                              ? "bg-emerald-500"
                              : "bg-red-500"
                          }`}
                        />

                        {product.status === "Active"
                          ? t.productsPage.status.active
                          : t.productsPage.status.outOfStock}
                      </span>
                    </td>

                    {/* Updated */}
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-400">
                      {product.updated || "-"}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <div className="relative flex justify-end">
                        <button
                          onClick={(e) =>
                            toggleActionMenu(e, product.id)
                          }
                          className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-500 transition"
                        >
                          <MoreVertical size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}