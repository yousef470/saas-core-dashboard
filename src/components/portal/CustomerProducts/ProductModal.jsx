import {
  Package,
  Pencil,
  X,
} from "lucide-react";

import {
  mutedTextClasses,
  primaryButtonClasses,
  secondaryButtonClasses,
  ProductInput,
} from "./ProductUI";

export default function ProductModal({
  isOpen,
  isArabic,
  editingProduct,
  formData,
  setFormData,
  closeModal,
  handleSubmit,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4"
    >
      {/* MODAL BACKDROP */}

      <button
        type="button"
        aria-label={isArabic ? "إغلاق النافذة" : "Close modal"}
        onClick={closeModal}
        className="absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-sm"
      />

      {/* MODAL CONTENT */}

      <div className="relative z-10 my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* MODAL HEADER */}

        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              {editingProduct ? (
                <Pencil size={18} />
              ) : (
                <Package size={18} />
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {editingProduct
                  ? isArabic
                    ? "تعديل المنتج"
                    : "Edit Product"
                  : isArabic
                    ? "إضافة منتج"
                    : "Add Product"}
              </h2>

              <p className={`mt-1 text-sm ${mutedTextClasses}`}>
                {isArabic
                  ? "أدخل بيانات المنتج الخاصة بك."
                  : "Enter the details for your product."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label={isArabic ? "إغلاق" : "Close"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* MODAL BODY */}

        <form onSubmit={handleSubmit} className="space-y-5 px-5 py-6 sm:px-6">
          <ProductInput
            label={isArabic ? "اسم المنتج" : "Product Name"}
            value={formData.name}
            onChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                name: value,
              }))
            }
            placeholder={
              isArabic ? "مثال: لابتوب Dell" : "e.g. Dell Laptop"
            }
            required
          />

          <ProductInput
            label={isArabic ? "الفئة" : "Category"}
            value={formData.category}
            onChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                category: value,
              }))
            }
            placeholder={
              isArabic ? "مثال: إلكترونيات" : "e.g. Electronics"
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <ProductInput
              label={isArabic ? "السعر" : "Price"}
              type="number"
              min="0"
              value={formData.price}
              onChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  price: value,
                }))
              }
              placeholder="0"
            />

            <ProductInput
              label={isArabic ? "المخزون" : "Stock"}
              type="number"
              min="0"
              value={formData.stock}
              onChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  stock: value,
                }))
              }
              placeholder="0"
            />
          </div>

          <ProductInput
            label={isArabic ? "رابط الصورة" : "Image URL"}
            value={formData.image}
            onChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                image: value,
              }))
            }
            placeholder="https://..."
          />

          {/* MODAL ACTIONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:flex-row">
            <button
              type="button"
              onClick={closeModal}
              className={`${secondaryButtonClasses} flex-1`}
            >
              {isArabic ? "إلغاء" : "Cancel"}
            </button>

            <button
              type="submit"
              className={`${primaryButtonClasses} flex-1`}
            >
              {editingProduct
                ? isArabic
                  ? "حفظ التعديلات"
                  : "Save Changes"
                : isArabic
                  ? "إضافة المنتج"
                  : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}