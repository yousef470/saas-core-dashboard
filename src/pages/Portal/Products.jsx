import { useState } from "react";

import {
  Package,
  Plus,
  X,
  Search,
  Pencil,
  Trash2,
  Boxes,
  Tag,
  Layers,
  ShoppingBag,
  DollarSign,
  CalendarDays,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";

import { getCustomerProductSales } from "../../services/customerProductSaleService";

/* =========================================================
   SHARED STYLES
========================================================= */

const cardClasses =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400";

const primaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-600";

const secondaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

const headingClasses = "text-slate-900 dark:text-white";

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function ProductInput({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  min,
  placeholder,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <input
        type={type}
        value={value}
        min={min}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClasses}
      />
    </div>
  );
}

function ProductStat({ icon: Icon, label, value }) {
  return (
    <div className={`${cardClasses} flex min-w-0 items-center gap-3 px-4 py-4`}>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className={`text-xs ${mutedTextClasses}`}>{label}</p>

        <p className={`mt-1 text-lg font-bold ${headingClasses}`}>{value}</p>
      </div>
    </div>
  );
}

function SalesOverviewCard({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-slate-800/60 sm:px-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className={`text-xs ${mutedTextClasses}`}>{label}</p>

        <p className={`mt-1 break-words text-xl font-bold ${headingClasses}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function ProductStatusBadge({ status, isArabic }) {
  const isActive = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm ${
        isActive
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400"
          : "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-red-500"
        }`}
      />

      {isActive
        ? isArabic
          ? "نشط"
          : "Active"
        : isArabic
          ? "نفد المخزون"
          : "Out of Stock"}
    </span>
  );
}

/* =========================================================
   CUSTOMER PRODUCTS
========================================================= */

export default function CustomerProducts() {
  const { user, isGuest } = useAuth();

  const { lang } = useTheme();

  const isArabic = lang === "ar";

  const guestPortalData = isGuest ? user?.portalData || {} : {};

  /* ---------------------------------------------------------
     PRODUCTS
  --------------------------------------------------------- */

  const [products, setProducts] = useState(() => {
    if (isGuest) {
      return guestPortalData.products || [];
    }

    const allProducts = getProducts();

    return allProducts.filter(
      (product) => String(product.customerId) === String(user?.id),
    );
  });

  /* ---------------------------------------------------------
     SALES
  --------------------------------------------------------- */

  const [sales] = useState(() => {
    if (isGuest) {
      return guestPortalData.productSales || [];
    }

    const allSales = getCustomerProductSales();

    return allSales.filter(
      (sale) => String(sale.customerId) === String(user?.id),
    );
  });

  /* ---------------------------------------------------------
     UI STATE
  --------------------------------------------------------- */

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
  });

  /* ---------------------------------------------------------
     FILTERED PRODUCTS
  --------------------------------------------------------- */

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return true;
    }

    return (
      product.name?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query)
    );
  });

  /* ---------------------------------------------------------
     STATISTICS
  --------------------------------------------------------- */

  const activeProducts = products.filter(
    (product) => product.status === "Active",
  ).length;

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock || 0),
    0,
  );

  const totalSales = sales.reduce(
    (sum, sale) => sum + Number(sale.total || 0),
    0,
  );

  /* ---------------------------------------------------------
     DATE HELPERS
  --------------------------------------------------------- */

  const formatSaleDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return parsedDate.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  /* ---------------------------------------------------------
     MODAL HANDLERS
  --------------------------------------------------------- */

  const openAddModal = () => {
    if (isGuest) return;

    setEditingProduct(null);

    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      image: "",
    });

    setShowModal(true);
  };

  const openEditModal = (product) => {
    if (isGuest) return;

    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: String(product.price || "").replace("$", ""),
      stock: product.stock ?? "",
      image: product.image || "",
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);

    setEditingProduct(null);
  };

  /* ---------------------------------------------------------
     SAVE PRODUCT
  --------------------------------------------------------- */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isGuest || !formData.name.trim()) {
      return;
    }

    const productPrice = `$${Number(formData.price) || 0}`;

    const productStock = Number(formData.stock) || 0;

    const productImage =
      formData.image.trim() ||
      editingProduct?.image ||
      "https://picsum.photos/100";

    const productStatus = productStock > 0 ? "Active" : "Out of Stock";

    if (editingProduct) {
      const updatedProduct = {
        ...editingProduct,

        name: formData.name.trim(),

        category: formData.category.trim(),

        price: productPrice,

        stock: productStock,

        status: productStatus,

        image: productImage,

        updated: new Date().toLocaleDateString(),
      };

      const updatedProducts = updateProduct(updatedProduct);

      setProducts(
        updatedProducts.filter(
          (product) => String(product.customerId) === String(user?.id),
        ),
      );
    } else {
      const product = {
        id: Date.now(),

        image: productImage,

        name: formData.name.trim(),

        category: formData.category.trim(),

        price: productPrice,

        stock: productStock,

        status: productStatus,

        updated: new Date().toLocaleDateString(),

        customerId: user?.id || "",

        customerName: user?.name || "",

        customerEmail: user?.email || "",

        source: "portal",
      };

      const updatedProducts = addProduct(product);

      setProducts(
        updatedProducts.filter(
          (item) => String(item.customerId) === String(user?.id),
        ),
      );
    }

    closeModal();
  };

  /* ---------------------------------------------------------
     DELETE PRODUCT
  --------------------------------------------------------- */

  const handleDelete = (productId) => {
    if (isGuest) return;

    const confirmed = window.confirm(
      isArabic
        ? "هل أنت متأكد من حذف هذا المنتج؟"
        : "Are you sure you want to delete this product?",
    );

    if (!confirmed) {
      return;
    }

    const updatedProducts = deleteProduct(productId);

    setProducts(
      updatedProducts.filter(
        (product) => String(product.customerId) === String(user?.id),
      ),
    );
  };

  /* ---------------------------------------------------------
     RENDER
  --------------------------------------------------------- */

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="space-y-10">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {isArabic ? "منتجاتي" : "My Products"}
            </h1>

            <p className={`mt-1.5 text-sm ${mutedTextClasses}`}>
              {isArabic
                ? "إدارة المنتجات الخاصة بحسابك"
                : "Manage the products associated with your account"}
            </p>
          </div>

          {!isGuest && (
            <button
              type="button"
              onClick={openAddModal}
              className={`${primaryButtonClasses} w-full shrink-0 sm:w-auto`}
            >
              <Plus size={17} />

              {isArabic ? "إضافة منتج" : "Add Product"}
            </button>
          )}
        </div>

        {/* =====================================================
            PRODUCT STATS
        ====================================================== */}

        <section>
          <div className="mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-200">
              {isArabic ? "نظرة عامة على المنتجات" : "Product Overview"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ProductStat
              icon={Package}
              label={isArabic ? "إجمالي المنتجات" : "Total Products"}
              value={products.length}
            />

            <ProductStat
              icon={Boxes}
              label={isArabic ? "منتجات نشطة" : "Active Products"}
              value={activeProducts}
            />

            <ProductStat
              icon={Layers}
              label={isArabic ? "إجمالي المخزون" : "Total Stock"}
              value={totalStock}
            />
          </div>
        </section>

        {/* =====================================================
            SEARCH
        ====================================================== */}

        <div className={`${cardClasses} p-3`}>
          <div className="relative">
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
              className={`${inputClasses} ${
                isArabic ? "pr-10 pl-4" : "pl-10 pr-4"
              }`}
            />
          </div>
        </div>

        {/* =====================================================
            PRODUCTS SECTION
        ====================================================== */}

        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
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
            <div className={`${cardClasses} px-6 py-16 text-center`}>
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

              <p
                className={`mx-auto mt-2 max-w-md text-sm ${mutedTextClasses}`}
              >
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
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`${cardClasses} group min-w-0 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  {/* PRODUCT IMAGE */}

                  <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={product.image || "https://picsum.photos/100"}
                      alt={product.name}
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

                  <div className="p-5">
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-slate-900 dark:text-white">
                        {product.name}
                      </h2>

                      <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
                        <Tag
                          size={14}
                          className="shrink-0 text-slate-400 dark:text-slate-500"
                        />

                        <p className={`truncate text-xs ${mutedTextClasses}`}>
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
                      <div className="mt-5 flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                        >
                          <Pencil size={15} />

                          {isArabic ? "تعديل" : "Edit"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          aria-label={isArabic ? "حذف المنتج" : "Delete product"}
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

        {/* =====================================================
            SALES SECTION
        ====================================================== */}

        <section className="space-y-5">
          {/* SALES HEADER */}

          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {isArabic ? "مبيعات المنتجات" : "Product Sales"}
            </h2>

            <p className={`mt-1 text-sm ${mutedTextClasses}`}>
              {isArabic
                ? "متابعة عمليات البيع الخاصة بمنتجاتك."
                : "Track sales recorded for your products."}
            </p>
          </div>

          {/* SALES OVERVIEW */}

          <div className={`${cardClasses} p-4 sm:p-5`}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SalesOverviewCard
                icon={ShoppingBag}
                label={isArabic ? "إجمالي عمليات البيع" : "Total Sales"}
                value={sales.length}
              />

              <SalesOverviewCard
                icon={DollarSign}
                label={isArabic ? "إجمالي الإيرادات" : "Sales Revenue"}
                value={`$${totalSales.toFixed(2)}`}
              />
            </div>
          </div>

          {/* SALES LIST */}

          <div className={`${cardClasses} min-w-0 overflow-hidden`}>
            {sales.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <ShoppingBag size={24} />
                </div>

                <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
                  {isArabic ? "لا توجد مبيعات حتى الآن" : "No sales yet"}
                </h3>

                <p
                  className={`mx-auto mt-2 max-w-md text-sm ${mutedTextClasses}`}
                >
                  {isArabic
                    ? "عندما يتم تسجيل مبيعات لمنتجاتك ستظهر هنا."
                    : "When sales are recorded for your products, they will appear here."}
                </p>
              </div>
            ) : (
              <>
                {/* DESKTOP HEADER */}

                <div className="hidden border-b border-slate-200 px-5 py-3 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:grid sm:grid-cols-[minmax(0,1fr)_100px_130px_120px] sm:gap-4">
                  <span>{isArabic ? "المنتج" : "Product"}</span>

                  <span>{isArabic ? "الكمية" : "Quantity"}</span>

                  <span>{isArabic ? "التاريخ" : "Date"}</span>

                  <span className={isArabic ? "text-left" : "text-right"}>
                    {isArabic ? "الإجمالي" : "Total"}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {[...sales]
                    .sort(
                      (a, b) =>
                        new Date(b.soldAt || 0) - new Date(a.soldAt || 0),
                    )
                    .map((sale) => (
                      <div
                        key={sale.id}
                        className="px-4 py-5 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30 sm:px-5"
                      >
                        {/* MOBILE SALES ITEM */}

                        <div className="sm:hidden">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex min-w-0 items-start gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                                <Package size={17} />
                              </div>

                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                  {sale.productName || "-"}
                                </h3>

                                <p
                                  className={`mt-1 text-xs ${mutedTextClasses}`}
                                >
                                  {isArabic
                                    ? `الكمية: ${sale.quantity || 0}`
                                    : `Qty: ${sale.quantity || 0}`}
                                </p>
                              </div>
                            </div>

                            <p className="shrink-0 text-sm font-bold text-slate-900 dark:text-white">
                              ${Number(sale.total || 0).toFixed(2)}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 ${mutedTextClasses}`}
                            >
                              <CalendarDays size={13} />

                              {formatSaleDate(sale.soldAt)}
                            </span>

                            <span className={mutedTextClasses}>
                              {isArabic
                                ? `سعر الوحدة: $${Number(
                                    sale.unitPrice || 0,
                                  ).toFixed(2)}`
                                : `Unit: $${Number(sale.unitPrice || 0).toFixed(
                                    2,
                                  )}`}
                            </span>
                          </div>

                          {sale.notes && (
                            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
                              <p className={`text-xs ${mutedTextClasses}`}>
                                {sale.notes}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* DESKTOP SALES ITEM */}

                        <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_100px_130px_120px] sm:items-center sm:gap-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                              <Package size={17} />
                            </div>

                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                {sale.productName || "-"}
                              </h3>

                              <p className={`mt-1 text-xs ${mutedTextClasses}`}>
                                {isArabic
                                  ? `سعر الوحدة: $${Number(
                                      sale.unitPrice || 0,
                                    ).toFixed(2)}`
                                  : `Unit: $${Number(
                                      sale.unitPrice || 0,
                                    ).toFixed(2)}`}
                              </p>
                            </div>
                          </div>

                          <span className="text-sm text-slate-700 dark:text-slate-300">
                            {sale.quantity || 0}
                          </span>

                          <span className={`text-xs ${mutedTextClasses}`}>
                            {formatSaleDate(sale.soldAt)}
                          </span>

                          <div
                            className={isArabic ? "text-left" : "text-right"}
                          >
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              ${Number(sale.total || 0).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {sale.notes && (
                          <div className="mt-4 hidden rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60 sm:block">
                            <p className={`text-xs ${mutedTextClasses}`}>
                              {sale.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      {/* =====================================================
          PRODUCT MODAL
      ====================================================== */}

      {!isGuest && showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4">
          {/* MODAL BACKDROP */}

          <button
            type="button"
            aria-label={isArabic ? "إغلاق النافذة" : "Close modal"}
            onClick={closeModal}
            className="absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-sm"
          />

          {/* MODAL CONTENT */}

          <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            {/* MODAL HEADER */}

            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800">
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

            <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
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
                placeholder={isArabic ? "مثال: إلكترونيات" : "e.g. Electronics"}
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
      )}
    </div>
  );
}