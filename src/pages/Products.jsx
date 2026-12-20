import { useEffect, useState } from "react";
import { Package, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";
import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

import ProductsStats from "../components/dashboard-pages/products/ProductsStats";
import ProductsToolbar from "../components/dashboard-pages/products/ProductsToolbar";
import ProductsList from "../components/dashboard-pages/products/ProductsList";
import ProductsActionMenu from "../components/dashboard-pages/products/ProductsActionMenu";
import ProductsPagination from "../components/dashboard-pages/products/ProductsPagination";
import ProductsModals from "../components/dashboard-pages/products/ProductsModals";

function Products() {
  const { t } = useTheme();
  const { user, isGuest } = useAuth();

  const isGuestAdmin =
    isGuest && user?.accountType === "owner" && user?.isDemo === true;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const [showAddModal, setShowAddModal] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const [editingProduct, setEditingProduct] = useState(null);

  const [products, setProducts] = useState(() =>
    isGuestAdmin
      ? (mockAdminDashboardData.products || []).map((product) => ({
          ...product,
        }))
      : getProducts(),
  );

  const [imagePreview, setImagePreview] = useState(null);
  const [toast, setToast] = useState("");
  const [productToDelete, setProductToDelete] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const [activeMenu, setActiveMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState(null);

  const itemsPerPage = 6;

  // =========================================
  // Close Action Menu
  // =========================================

  const closeActionMenu = () => {
    setActiveMenu(null);
    setMenuPosition(null);
  };

  useEffect(() => {
    const closeMenu = () => {
      setActiveMenu(null);
      setMenuPosition(null);
    };

    window.addEventListener("scroll", closeMenu, true);
    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("scroll", closeMenu, true);
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  // =========================================
  // Modal Scroll Handling
  // =========================================

  useEffect(() => {
    const isModalOpen =
      showAddModal ||
      Boolean(editingProduct) ||
      Boolean(selectedProduct) ||
      Boolean(productToDelete);

    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [
    showAddModal,
    editingProduct,
    selectedProduct,
    productToDelete,
  ]);

  // =========================================
  // Filters
  // =========================================

  const filteredProducts = products.filter((product) => {
    const searchValue = search.toLowerCase();

    const searchMatch =
      String(product.name || "")
        .toLowerCase()
        .includes(searchValue) ||
      String(product.category || "")
        .toLowerCase()
        .includes(searchValue) ||
      String(product.customerName || "")
        .toLowerCase()
        .includes(searchValue) ||
      String(product.customerEmail || "")
        .toLowerCase()
        .includes(searchValue) ||
      String(product.id || "").includes(search);

    const statusMatch =
      statusFilter === "all" || product.status === statusFilter;

    return searchMatch && statusMatch;
  });

  // =========================================
  // Sorting
  // =========================================

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price") {
      const priceB =
        b.price !== undefined && b.price !== null
          ? String(b.price)
          : "0";

      const priceA =
        a.price !== undefined && a.price !== null
          ? String(a.price)
          : "0";

      return (
        (Number(priceB.replace("$", "")) || 0) -
        (Number(priceA.replace("$", "")) || 0)
      );
    }

    if (sortBy === "status") {
      return (a.status || "").localeCompare(b.status || "");
    }

    if (sortBy === "stock") {
      return (b.stock || 0) - (a.stock || 0);
    }

    return (a.name || "").localeCompare(b.name || "");
  });

  // =========================================
  // Pagination
  // =========================================

  const totalPages =
    Math.ceil(sortedProducts.length / itemsPerPage) || 1;

  const effectiveCurrentPage = Math.min(currentPage, totalPages);

  const indexOfLast = effectiveCurrentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;

  const currentProducts = sortedProducts.slice(
    indexOfFirst,
    indexOfLast,
  );

  // =========================================
  // Toast
  // =========================================

  const showToastMessage = (msg) => {
    setToast(msg);

    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  // =========================================
  // Add Product
  // =========================================

  const handleAddProduct = () => {
    if (
      !newProduct.name.trim() ||
      !newProduct.price ||
      Number(newProduct.price) <= 0 ||
      newProduct.stock === "" ||
      Number(newProduct.stock) < 0
    ) {
      return;
    }

    const currentId = Date.now();
    const currentDateString = new Date().toLocaleDateString();

    const product = {
      id: currentId,
      image: imagePreview || "https://picsum.photos/100",
      name: newProduct.name,
      category: newProduct.category,
      price: `$${newProduct.price}`,
      stock: Number(newProduct.stock),
      status:
        Number(newProduct.stock) > 0
          ? "Active"
          : "Out of Stock",
      updated: currentDateString,
    };

    if (isGuestAdmin) {
      setProducts((prev) => [...prev, product]);
    } else {
      setProducts(addProduct(product));
    }

    setNewProduct({
      name: "",
      category: "",
      price: "",
      stock: "",
    });

    setImagePreview(null);
    setShowAddModal(false);
    setCurrentPage(1);

    showToastMessage("Product Added Successfully");
  };

  // =========================================
  // Delete Product
  // =========================================

  const handleDeleteProduct = (id) => {
    if (isGuestAdmin) {
      setProducts((prev) =>
        prev.filter((product) => product.id !== id),
      );
    } else {
      setProducts(deleteProduct(id));
    }

    showToastMessage("Product Deleted Successfully");

    setProductToDelete(null);
    closeActionMenu();
  };

  // =========================================
  // Edit Product
  // =========================================

  const handleEditProduct = (product) => {
    setEditingProduct({ ...product });
    closeActionMenu();
  };

  const handleSaveEdit = () => {
    if (!editingProduct) return;

    const currentDateString = new Date().toLocaleDateString();

    const updatedProduct = {
      ...editingProduct,
      updated: currentDateString,
      status:
        Number(editingProduct.stock) > 0
          ? "Active"
          : "Out of Stock",
    };

    if (isGuestAdmin) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === updatedProduct.id
            ? updatedProduct
            : product,
        ),
      );
    } else {
      setProducts(updateProduct(updatedProduct));
    }

    setEditingProduct(null);

    showToastMessage("Product Updated Successfully");
  };

  // =========================================
  // Revenue
  // =========================================

  const revenue = products.reduce((total, product) => {
    const priceStr =
      product.price !== undefined && product.price !== null
        ? String(product.price)
        : "0";

    return (
      total +
      (Number(priceStr.replace("$", "")) || 0) *
        (Number(product.stock) || 0)
    );
  }, 0);

  // =========================================
  // Export
  // =========================================

  const handleExport = () => {
    const headers =
      "ID,Name,Category,Customer,Customer Email,Price,Stock,Status,Updated\n";

    const escapeCSV = (value) => {
      const text = String(value ?? "");

      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = products
      .map((p) =>
        [
          p.id,
          p.name,
          p.category,
          p.customerName || "",
          p.customerEmail || "",
          p.price,
          p.stock,
          p.status,
          p.updated,
        ]
          .map(escapeCSV)
          .join(","),
      )
      .join("\n");

    const csv = "\uFEFF" + headers + rows;

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "products.csv";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);
  };

  // =========================================
  // Customer Initial
  // =========================================

  const getCustomerInitial = (product) => {
    return (
      product.customerName?.charAt(0)?.toUpperCase() || "C"
    );
  };

  // =========================================
  // Action Menu Position
  // =========================================

  const toggleActionMenu = (e, productId) => {
    e.stopPropagation();

    if (activeMenu === productId) {
      closeActionMenu();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();

    const menuWidth = 160;
    const menuHeight = 140;

    let left = rect.right - menuWidth;
    let top = rect.bottom + 8;

    if (top + menuHeight > window.innerHeight - 8) {
      top = rect.top - menuHeight - 8;
    }

    if (top < 8) {
      top = 8;
    }

    if (left < 8) {
      left = 8;
    }

    if (left + menuWidth > window.innerWidth - 8) {
      left = window.innerWidth - menuWidth - 8;
    }

    setActiveMenu(productId);

    setMenuPosition({
      top,
      left,
    });
  };

  const activeProduct = products.find(
    (product) => product.id === activeMenu,
  );

  // =========================================
  // Render
  // =========================================

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full min-w-0 p-3 sm:p-6 max-w-7xl mx-auto text-slate-800 dark:text-slate-100"
      onClick={() => activeMenu && closeActionMenu()}
    >
      <div className="space-y-5 sm:space-y-6 min-w-0">
        {/* Toast */}

        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-5 z-[120] max-w-[calc(100vw-2rem)] bg-emerald-600 text-white px-4 sm:px-5 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2">
            <CheckCircle size={17} className="shrink-0" />

            <span>{toast}</span>
          </div>
        )}

        {/* Header */}

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Package size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {t.productsPage.title}
              </h1>

              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {t.productsPage.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}

        <ProductsStats
          products={products}
          revenue={revenue}
          t={t}
        />

        {/* Toolbar */}

        <ProductsToolbar
          t={t}
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          setCurrentPage={setCurrentPage}
          handleExport={handleExport}
          setShowAddModal={setShowAddModal}
        />

        {/* Products Info */}

        <div className="flex items-center justify-between px-1 min-w-0">
          <p className="text-xs sm:text-sm text-slate-500">
            {t.productsPage.info.showing}{" "}

            <span className="font-semibold text-slate-700 dark:text-white">
              {currentProducts.length}
            </span>{" "}

            {t.productsPage.info.of}{" "}

            <span className="font-semibold text-slate-700 dark:text-white">
              {filteredProducts.length}
            </span>{" "}

            {t.productsPage.info.products}
          </p>
        </div>

        {/* Products List */}

        <ProductsList
          products={currentProducts}
          t={t}
          getCustomerInitial={getCustomerInitial}
          setSelectedProduct={setSelectedProduct}
          handleEditProduct={handleEditProduct}
          setProductToDelete={setProductToDelete}
          toggleActionMenu={toggleActionMenu}
        />

        {/* Action Menu */}

        {activeMenu && (
          <ProductsActionMenu
            product={activeProduct}
            menuPosition={menuPosition}
            t={t}
            setSelectedProduct={setSelectedProduct}
            handleEditProduct={handleEditProduct}
            setProductToDelete={setProductToDelete}
            closeMenu={closeActionMenu}
          />
        )}

        {/* Pagination */}

        <ProductsPagination
          currentPage={effectiveCurrentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {/* Modals */}

      <ProductsModals
        t={t}
        showAddModal={showAddModal}
        setShowAddModal={setShowAddModal}
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        handleAddProduct={handleAddProduct}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
        handleSaveEdit={handleSaveEdit}
        productToDelete={productToDelete}
        setProductToDelete={setProductToDelete}
        handleDeleteProduct={handleDeleteProduct}
      />
    </motion.div>
  );
}

export default Products;