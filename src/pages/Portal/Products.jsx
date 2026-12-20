import { useState } from "react";

import {
  Plus,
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

import {
  mutedTextClasses,
  primaryButtonClasses,
} from "../../components/portal/CustomerProducts/ProductUI";

import ProductStats from "../../components/portal/CustomerProducts/ProductStats";
import ProductsList from "../../components/portal/CustomerProducts/ProductsList";
import ProductSalesSection from "../../components/portal/CustomerProducts/ProductSalesSection";
import ProductModal from "../../components/portal/CustomerProducts/ProductModal";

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
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8"
    >
      <div className="min-w-0 space-y-8 sm:space-y-10">
        {/* HEADER */}

        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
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

        {/* PRODUCT STATS */}

        <ProductStats
          isArabic={isArabic}
          totalProducts={products.length}
          activeProducts={activeProducts}
          totalStock={totalStock}
        />

        {/* PRODUCTS LIST */}

        <ProductsList
          products={products}
          search={search}
          setSearch={setSearch}
          filteredProducts={filteredProducts}
          isArabic={isArabic}
          isGuest={isGuest}
          openAddModal={openAddModal}
          openEditModal={openEditModal}
          handleDelete={handleDelete}
        />

        {/* SALES SECTION */}

        <ProductSalesSection
          sales={sales}
          totalSales={totalSales}
          isArabic={isArabic}
          formatSaleDate={formatSaleDate}
        />
      </div>

      {/* PRODUCT MODAL */}

      {!isGuest && (
        <ProductModal
          isOpen={showModal}
          isArabic={isArabic}
          editingProduct={editingProduct}
          formData={formData}
          setFormData={setFormData}
          closeModal={closeModal}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
}