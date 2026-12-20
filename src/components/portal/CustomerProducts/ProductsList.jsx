import {
  Package,
  Plus,
  Search,
  Tag,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  cardClasses,
  mutedTextClasses,
  primaryButtonClasses,
  ProductStatusBadge,
} from "./ProductUI";

export default function ProductsList({

  search,
  setSearch,
  filteredProducts,
  isArabic,
  isGuest,
  openAddModal,
  openEditModal,
  handleDelete,
}) {
  return (
    <>
      {/* SEARCH */}

      <div className={`${cardClasses} min-w-0 p-3`}>
        <div className="relative min-w-0">
          <Search
            size={18}
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 ${
              isArabic ? "right-3.5" : "left-3.5"
            }`}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isArabic
                ? "ابحث باسم المنتج أو الفئة..."
                : "Search by product name or category..."
            }
            className={`w-full min-w-0 rounded-xl border border-slate-200 bg-white py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 ${
              isArabic ? "pr-10 pl-4" : "pl-10 pr-4"
            }`}
          />
        </div>
      </div>

      {/* PRODUCTS */}

      <section className="min-w-0">
        <div className="mb-4 flex min-w-0 items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "المنتجات" : "Products"}
            </h2>

            <p className={`mt-1 text-sm ${mutedTextClasses}`}>
              {isArabic
                ? "جميع المنتجات المرتبطة بحسابك."
                : "All products associated with your account."}
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            {filteredProducts.length}
          </span>
        </div>

        {/* EMPTY STATE */}

        {filteredProducts.length === 0 ? (
          <div
            className={`${cardClasses} min-w-0 px-6 py-14 text-center`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              {search ? <Search size={25} /> : <Package size={25} />}
            </div>

            <h2 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
              {search
                ? isArabic
                  ? "لا توجد نتائج"
                  : "No products found"
                : isArabic
                  ? "لا توجد منتجات حتى الآن"
                  : "No products yet"}
            </h2>

            <p className={`mx-auto mt-2 max-w-md break-words text-sm ${mutedTextClasses}`}>
              {search
                ? isArabic
                  ? "جرّب البحث باستخدام اسم منتج أو فئة مختلفة."
                  : "Try searching with a different product name or category."
                : isArabic
                  ? "ابدأ بإضافة أول منتج إلى حسابك."
                  : "Get started by adding your first product."}
            </p>

            {!search && !isGuest && (
              <button
                type="button"
                onClick={openAddModal}
                className={`${primaryButtonClasses} mt-5`}
              >
                <Plus size={16} />

                {isArabic ? "إضافة منتج" : "Add Product"}
              </button>
            )}
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`${cardClasses} group min-w-0 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
              >
                {/* PRODUCT IMAGE */}

                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800 sm:h-52">
                  <img
                    src={product.image || "https://picsum.photos/100"}
                    alt={product.name || "Product"}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://picsum.photos/100";
                    }}
                  />

                  <div
                    className={`absolute top-3 ${
                      isArabic ? "right-3" : "left-3"
                    }`}
                  >
                    <ProductStatusBadge
                      status={product.status}
                      isArabic={isArabic}
                    />
                  </div>
                </div>

                {/* PRODUCT CONTENT */}

                <div className="min-w-0 p-5">
                  <div className="min-w-0">
                    <h2 className="break-words text-base font-semibold text-slate-900 dark:text-white">
                      {product.name}
                    </h2>

                    <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
                      <Tag
                        size={14}
                        className="shrink-0 text-slate-400 dark:text-slate-500"
                      />

                      <p className={`min-w-0 break-words text-xs ${mutedTextClasses}`}>
                        {product.category ||
                          (isArabic ? "بدون فئة" : "Uncategorized")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <p className={`text-xs ${mutedTextClasses}`}>
                        {isArabic ? "السعر" : "Price"}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold text-slate-900 dark:text-white">
                        {typeof product.price === "number"
                          ? `$${product.price.toFixed(2)}`
                          : product.price || "$0"}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className={`text-xs ${mutedTextClasses}`}>
                        {isArabic ? "المخزون" : "Stock"}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                        {product.stock ?? 0}
                      </p>
                    </div>
                  </div>

                  {/* PRODUCT ACTIONS */}

                  {!isGuest && (
                    <div className="mt-5 flex min-w-0 gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                      >
                        <Pencil size={15} className="shrink-0" />

                        {isArabic ? "تعديل" : "Edit"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        aria-label={
                          isArabic ? "حذف المنتج" : "Delete product"
                        }
                        title={isArabic ? "حذف المنتج" : "Delete product"}
                        className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}