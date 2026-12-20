import { X, ShoppingBag } from "lucide-react";

function InputField({
  label,
  value,
  onChange,
  type = "text",
  min,
  max,
  placeholder,
}) {
  return (
    <div className="min-w-0">
      <label
        className="mb-2 block text-sm font-medium"
        style={{ color: "var(--text-main)" }}
      >
        {label}
      </label>

      <input
        type={type}
        value={value}
        min={min}
        max={max}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 rounded-xl px-3 sm:px-4 py-3 text-sm outline-none transition-all focus:ring-2"
        style={{
          backgroundColor: "var(--bg-main)",
          color: "var(--text-main)",
          boxShadow: "inset 0 0 0 1px var(--border-color)",
        }}
      />
    </div>
  );
}

export default function CustomerProductSaleModal({
  show,
  customer,
  products,
  lang,
  saleForm,
  setSaleForm,
  onClose,
  onSubmit,
}) {
  if (!show) {
    return null;
  }

  const isArabic = lang === "ar";

  const selectedProduct = products.find(
    (product) =>
      String(product.id) ===
      String(saleForm.productId)
  );

  const availableStock = Number(
    selectedProduct?.stock || 0
  );

  const quantity = Number(saleForm.quantity) || 0;

  const unitPrice = Number(saleForm.unitPrice) || 0;

  const total = quantity * unitPrice;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-3 sm:p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[3px]"
        onClick={onClose}
      />

      <div
        className="relative z-10 my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] w-full max-w-lg min-w-0 overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl shadow-2xl"
        style={{
          backgroundColor: "var(--bg-card)",
        }}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 pb-4 pt-5 sm:pt-6">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--primary-color) 9%, transparent)",
                color: "var(--primary-color)",
              }}
            >
              <ShoppingBag size={18} />
            </div>

            <div className="min-w-0">
              <h2
                className="text-base sm:text-lg font-semibold break-words"
                style={{
                  color: "var(--text-main)",
                }}
              >
                {isArabic
                  ? "تسجيل عملية بيع"
                  : "Record Product Sale"}
              </h2>

              <p
                className="mt-1 text-xs sm:text-sm break-words"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {isArabic
                  ? `تسجيل بيع لمنتج خاص بـ ${
                      customer?.name ||
                      customer?.fullName ||
                      ""
                    }`
                  : `Record a sale for ${
                      customer?.name ||
                      customer?.fullName ||
                      "this customer"
                    }`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isArabic ? "إغلاق" : "Close"}
            className="shrink-0 rounded-xl p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
            style={{
              color: "var(--text-muted)",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}

        <form
          onSubmit={onSubmit}
          className="space-y-4 sm:space-y-5 px-4 sm:px-6 pb-5 sm:pb-6"
        >
          {/* PRODUCT */}

          <div className="min-w-0">
            <label
              className="mb-2 block text-sm font-medium"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic ? "المنتج" : "Product"}
            </label>

            <select
              value={saleForm.productId}
              onChange={(e) => {
                const productId = e.target.value;

                const product = products.find(
                  (item) =>
                    String(item.id) ===
                    String(productId)
                );

                setSaleForm((prev) => ({
                  ...prev,
                  productId,
                  unitPrice: product
                    ? String(
                        Number(
                          String(
                            product.price || "0"
                          ).replace("$", "")
                        ) || 0
                      )
                    : "",
                }));
              }}
              className="w-full min-w-0 rounded-xl px-3 sm:px-4 py-3 text-sm outline-none transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--bg-main)",
                color: "var(--text-main)",
                boxShadow:
                  "inset 0 0 0 1px var(--border-color)",
              }}
            >
              <option value="">
                {isArabic
                  ? "اختر المنتج"
                  : "Select product"}
              </option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                  disabled={
                    Number(product.stock || 0) <= 0
                  }
                >
                  {product.name} —{" "}
                  {isArabic
                    ? `المخزون: ${product.stock || 0}`
                    : `Stock: ${product.stock || 0}`}
                </option>
              ))}
            </select>
          </div>

          {/* QUANTITY + PRICE */}

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:gap-5">
            <InputField
              label={isArabic ? "الكمية" : "Quantity"}
              type="number"
              min="1"
              max={availableStock || undefined}
              value={saleForm.quantity}
              onChange={(value) =>
                setSaleForm((prev) => ({
                  ...prev,
                  quantity: value,
                }))
              }
              placeholder="1"
            />

            <InputField
              label={
                isArabic
                  ? "سعر البيع للوحدة"
                  : "Sale Price / Unit"
              }
              type="number"
              min="0"
              value={saleForm.unitPrice}
              onChange={(value) =>
                setSaleForm((prev) => ({
                  ...prev,
                  unitPrice: value,
                }))
              }
              placeholder="0"
            />
          </div>

          {/* PAYMENT METHOD */}

          <div className="min-w-0">
            <label
              className="mb-2 block text-sm font-medium"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic
                ? "طريقة الدفع"
                : "Payment Method"}
            </label>

            <select
              value={saleForm.paymentMethod || ""}
              onChange={(e) =>
                setSaleForm((prev) => ({
                  ...prev,
                  paymentMethod: e.target.value,
                }))
              }
              required
              className="w-full min-w-0 rounded-xl px-3 sm:px-4 py-3 text-sm outline-none transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--bg-main)",
                color: "var(--text-main)",
                boxShadow:
                  "inset 0 0 0 1px var(--border-color)",
              }}
            >
              <option value="">
                {isArabic
                  ? "اختر طريقة الدفع"
                  : "Select payment method"}
              </option>

              <option value="cash">
                {isArabic ? "نقدي" : "Cash"}
              </option>

              <option value="card">
                {isArabic ? "بطاقة" : "Card"}
              </option>

              <option value="bank_transfer">
                {isArabic
                  ? "تحويل بنكي"
                  : "Bank Transfer"}
              </option>

              <option value="wallet">
                {isArabic
                  ? "محفظة إلكترونية"
                  : "Wallet"}
              </option>
            </select>
          </div>

          {/* STOCK INFO */}

          {selectedProduct && (
            <div
              className="rounded-2xl px-3 sm:px-4 py-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--primary-color) 6%, transparent)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span
                  style={{
                    color: "var(--text-muted)",
                  }}
                >
                  {isArabic
                    ? "المخزون المتاح"
                    : "Available Stock"}
                </span>

                <span
                  className="font-semibold"
                  style={{
                    color: "var(--text-main)",
                  }}
                >
                  {availableStock}
                </span>
              </div>
            </div>
          )}

          {/* TOTAL */}

          <div
            className="rounded-2xl px-3 sm:px-4 py-4"
            style={{
              backgroundColor: "var(--bg-main)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-sm"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {isArabic
                  ? "إجمالي البيع"
                  : "Sale Total"}
              </span>

              <span
                className="text-lg font-bold"
                style={{
                  color: "var(--text-main)",
                }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* NOTES */}

          <div className="min-w-0">
            <label
              className="mb-2 block text-sm font-medium"
              style={{
                color: "var(--text-main)",
              }}
            >
              {isArabic
                ? "ملاحظات"
                : "Notes"}
            </label>

            <textarea
              value={saleForm.notes}
              onChange={(e) =>
                setSaleForm((prev) => ({
                  ...prev,
                  notes: e.target.value,
                }))
              }
              rows={3}
              placeholder={
                isArabic
                  ? "أي ملاحظات عن عملية البيع..."
                  : "Any notes about this sale..."
              }
              className="w-full min-w-0 resize-none rounded-xl px-3 sm:px-4 py-3 text-sm outline-none transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--bg-main)",
                color: "var(--text-main)",
                boxShadow:
                  "inset 0 0 0 1px var(--border-color)",
              }}
            />
          </div>

          {/* ACTIONS */}

          <div className="flex flex-col min-[420px]:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full min-w-0 flex-1 rounded-xl px-4 py-3 min-[420px]:py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
              style={{
                backgroundColor: "var(--bg-main)",
                color: "var(--text-main)",
              }}
            >
              {isArabic ? "إلغاء" : "Cancel"}
            </button>

            <button
              type="submit"
              className="w-full min-w-0 flex-1 rounded-xl px-4 py-3 min-[420px]:py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor:
                  "var(--primary-color)",
              }}
            >
              {isArabic
                ? "تسجيل البيع"
                : "Record Sale"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}