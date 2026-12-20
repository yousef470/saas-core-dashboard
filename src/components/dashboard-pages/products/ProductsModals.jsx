import { X, Trash2 } from "lucide-react";

export default function ProductsModals({
  t,
  showAddModal,
  setShowAddModal,
  newProduct,
  setNewProduct,
  imagePreview,
  setImagePreview,
  handleAddProduct,
  selectedProduct,
  setSelectedProduct,
  editingProduct,
  setEditingProduct,
  handleSaveEdit,
  productToDelete,
  setProductToDelete,
  handleDeleteProduct,
}) {
  const inputClass =
    "w-full min-w-0 h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-800 dark:text-white focus:outline-none focus:border-indigo-500";

  const modalBackdrop =
    "fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[80] p-3 sm:p-4";

  const modalCard =
    "w-full max-w-md p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 shadow-xl max-h-[90dvh] overflow-y-auto overscroll-contain";

  return (
    <>
      {/* ================= ADD MODAL ================= */}

      {showAddModal && (
        <div className={modalBackdrop}>
          <div
            className={modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {t.productsPage.modals.addProduct.title}
                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  Add a new product to your inventory
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 shrink-0 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <input
                placeholder={t.productsPage.modals.addProduct.productName}
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                className={inputClass}
              />

              <input
                placeholder={t.productsPage.modals.addProduct.category}
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
                className={inputClass}
              />

              <input
                placeholder={t.productsPage.modals.addProduct.price}
                type="number"
                min="0"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct((prev) => ({
                    ...prev,
                    price: e.target.value,
                  }))
                }
                className={inputClass}
              />

              <input
                placeholder={t.productsPage.modals.addProduct.stock}
                type="number"
                min="0"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct((prev) => ({
                    ...prev,
                    stock: e.target.value,
                  }))
                }
                className={inputClass}
              />

              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-medium block">
                  {t.productsPage.modals.addProduct.productImage}
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (!file) return;

                    const reader = new FileReader();

                    reader.onloadend = () => {
                      setImagePreview(reader.result);
                    };

                    reader.readAsDataURL(file);
                  }}
                  className="w-full min-w-0 text-xs text-slate-500 file:mr-2 sm:file:mr-4 file:py-2 file:px-3 sm:file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-slate-800 dark:file:text-slate-300"
                />
              </div>

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="preview"
                  className="w-full h-36 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200"
              >
                {t.productsPage.modals.addProduct.cancel}
              </button>

              <button
                onClick={handleAddProduct}
                disabled={
                  !newProduct.name.trim() ||
                  !newProduct.category.trim() ||
                  !newProduct.price ||
                  Number(newProduct.price) <= 0 ||
                  newProduct.stock === "" ||
                  Number(newProduct.stock) < 0
                }
                className="h-11 text-sm rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {t.productsPage.modals.addProduct.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= VIEW MODAL ================= */}

      {selectedProduct && (
        <div className={modalBackdrop}>
          <div
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl max-h-[90dvh] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end mb-3">
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name || ""}
              className="w-full h-36 sm:h-40 object-cover rounded-2xl mb-4 border border-slate-100 dark:border-slate-800"
            />

            <div className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-white break-words">
                    {selectedProduct.name}
                  </h2>

                  <p className="text-xs text-slate-400 mt-1 break-all">
                    {t.productsPage.table.id}: {selectedProduct.id}
                  </p>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold ${
                    selectedProduct.status === "Active"
                      ? "bg-emerald-500/10 text-emerald-600"
                      : "bg-red-500/10 text-red-600"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      selectedProduct.status === "Active"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  />

                  {selectedProduct.status === "Active"
                    ? t.productsPage.status.active
                    : t.productsPage.status.outOfStock}
                </span>
              </div>

              <hr className="border-slate-100 dark:border-slate-800" />

              <div className="grid grid-cols-2 gap-x-3 gap-y-4 text-slate-500 dark:text-slate-400">
                <div>{t.productsPage.table.category}:</div>

                <div className="text-slate-900 dark:text-white font-medium text-right break-words">
                  {selectedProduct.category}
                </div>

                {selectedProduct.customerId && (
                  <>
                    <div>Customer:</div>

                    <div className="text-slate-900 dark:text-white font-medium text-right break-words">
                      {selectedProduct.customerName || "Customer"}

                      {selectedProduct.customerEmail && (
                        <div className="text-[10px] text-slate-400 font-normal mt-0.5 break-all">
                          {selectedProduct.customerEmail}
                        </div>
                      )}
                    </div>
                  </>
                )}

                <div>{t.productsPage.table.price}:</div>

                <div className="text-slate-900 dark:text-white font-semibold text-right">
                  {selectedProduct.price}
                </div>

                <div>
                  {t.productsPage.modals.viewProduct.stockQuantity}:
                </div>

                <div className="text-slate-900 dark:text-white font-medium text-right">
                  {selectedProduct.stock} {t.productsPage.table.items}
                </div>

                <div>
                  {t.productsPage.modals.viewProduct.lastUpdated}:
                </div>

                <div className="text-slate-900 dark:text-white text-xs text-right">
                  {selectedProduct.updated || "-"}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedProduct(null)}
              className="w-full h-11 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium mt-6 text-sm transition text-slate-700 dark:text-slate-200"
            >
              {t.productsPage.modals.viewProduct.close}
            </button>
          </div>
        </div>
      )}

      {/* ================= EDIT MODAL ================= */}

      {editingProduct && (
        <div className={modalBackdrop}>
          <div
            className={modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                {t.productsPage.modals.editProduct.title}
              </h2>

              <button
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.name}
                </label>

                <input
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.category}
                </label>

                <input
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.price}
                </label>

                <input
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct((prev) => ({
                      ...prev,
                      price: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.stock}
                </label>

                <input
                  type="number"
                  min="0"
                  value={editingProduct.stock}
                  onChange={(e) =>
                    setEditingProduct((prev) => ({
                      ...prev,
                      stock: Number(e.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.statusOverride}
                </label>

                <select
                  value={editingProduct.status}
                  onChange={(e) =>
                    setEditingProduct((prev) => ({
                      ...prev,
                      status: e.target.value,
                    }))
                  }
                  className={`${inputClass} bg-white dark:bg-slate-800`}
                >
                  <option value="Active">
                    {t.productsPage.status.active}
                  </option>

                  <option value="Out of Stock">
                    {t.productsPage.status.outOfStock}
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-6">
              <button
                onClick={() => setEditingProduct(null)}
                className="h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200"
              >
                {t.productsPage.modals.editProduct.cancel}
              </button>

              <button
                onClick={handleSaveEdit}
                className="h-11 text-sm rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
              >
                {t.productsPage.modals.editProduct.saveChanges}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE MODAL ================= */}

      {productToDelete && (
        <div className={modalBackdrop}>
          <div
            className="w-full max-w-sm p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-11 h-11 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center mb-4">
              <Trash2 size={19} />
            </div>

            <h2 className="font-bold text-lg text-slate-900 dark:text-white">
              {t.productsPage.modals.deleteProduct.title}
            </h2>

            <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed break-words">
              {t.productsPage.modals.deleteProduct.message.replace(
                "{name}",
                productToDelete.name,
              )}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-6">
              <button
                onClick={() => setProductToDelete(null)}
                className="h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200"
              >
                {t.productsPage.modals.deleteProduct.cancel}
              </button>

              <button
                onClick={() => handleDeleteProduct(productToDelete.id)}
                className="h-11 text-sm rounded-xl bg-red-600 text-white font-medium transition hover:bg-red-700"
              >
                {t.productsPage.modals.deleteProduct.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}