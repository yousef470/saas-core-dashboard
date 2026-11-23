import { useEffect, useState } from "react";
import {
  Search,
  Package,
  DollarSign,
  AlertCircle,
  CheckCircle,
  X,
  Download,
  RotateCcw,
  Plus,
  MoreVertical,
  User,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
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

  const toggleActionMenu = (e, productId) => {
    e.stopPropagation();

    if (activeMenu === productId) {
      setActiveMenu(null);
      setMenuPosition(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();

    const menuWidth = 144;
    const menuHeight = 130;

    let left = rect.right - menuWidth;
    let top = rect.bottom + 8;

    // لو مفيش مساحة تحت الزرار، افتح فوقه
    if (top + menuHeight > window.innerHeight - 8) {
      top = rect.top - menuHeight - 8;
    }

    // منع خروج القائمة من الشاشة يمين/شمال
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
        b.price !== undefined && b.price !== null ? String(b.price) : "0";

      const priceA =
        a.price !== undefined && a.price !== null ? String(a.price) : "0";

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

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;

  const currentProducts = sortedProducts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage) || 1;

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
      status: Number(newProduct.stock) > 0 ? "Active" : "Out of Stock",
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

    showToastMessage("Product Added Successfully");
  };

  // =========================================
  // Delete Product
  // =========================================

  const handleDeleteProduct = (id) => {
    if (isGuestAdmin) {
      setProducts((prev) => prev.filter((product) => product.id !== id));
    } else {
      setProducts(deleteProduct(id));
    }

    showToastMessage("Product Deleted Successfully");

    setProductToDelete(null);
    setActiveMenu(null);
  };

  // =========================================
  // Edit Product
  // =========================================

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setActiveMenu(null);
  };

  const handleSaveEdit = () => {
    const currentDateString = new Date().toLocaleDateString();

    const updatedProduct = {
      ...editingProduct,
      updated: currentDateString,
      status: editingProduct.stock > 0 ? "Active" : "Out of Stock",
    };

    if (isGuestAdmin) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === updatedProduct.id ? updatedProduct : product,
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
      total + (Number(priceStr.replace("$", "")) || 0) * (product.stock || 0)
    );
  }, 0);

  // =========================================
  // Export
  // =========================================

  const handleExport = () => {
    const headers =
      "ID,Name,Category,Customer,Customer Email,Price,Stock,Status,Updated\n";

    const rows = products
      .map(
        (p) =>
          `${p.id},${p.name},${p.category},${
            p.customerName || ""
          },${p.customerEmail || ""},${p.price},${
            p.stock
          },${p.status},${p.updated}`,
      )
      .join("\n");

    const csv = headers + rows;

    const blob = new Blob([csv], {
      type: "text/csv",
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
    return product.customerName?.charAt(0)?.toUpperCase() || "C";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-3 sm:p-6 max-w-7xl mx-auto text-slate-800 dark:text-slate-100"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      <div className="space-y-6">
        {/* =========================================
            Toast
        ========================================= */}

        {toast && (
          <div className="fixed top-5 right-5 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-xl z-[70] text-sm font-medium flex items-center gap-2">
            <CheckCircle size={17} />
            {toast}
          </div>
        )}

        {/* =========================================
            Header
        ========================================= */}

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Package size={22} />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  {t.productsPage.title}
                </h1>

                <p className="text-sm text-slate-400 mt-1">
                  {t.productsPage.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            Stats
        ========================================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total */}
          <div className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {t.productsPage.stats.totalProducts}
                </p>

                <h3 className="mt-2 text-2xl font-semibold">
                  {products.length}
                </h3>
              </div>

              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 flex items-center justify-center">
                <Package size={18} />
              </div>
            </div>
          </div>

          {/* Active */}
          <div className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {t.productsPage.stats.activeProducts}
                </p>

                <h3 className="mt-2 text-2xl font-semibold">
                  {products.filter((p) => p.status === "Active").length}
                </h3>
              </div>

              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <CheckCircle size={18} />
              </div>
            </div>
          </div>

          {/* Out of stock */}
          <div className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {t.productsPage.stats.outOfStock}
                </p>

                <h3 className="mt-2 text-2xl font-semibold">
                  {products.filter((p) => p.status === "Out of Stock").length}
                </h3>
              </div>

              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <AlertCircle size={18} />
              </div>
            </div>
          </div>

          {/* Inventory */}
          <div className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {t.productsPage.stats.inventoryValue}
                </p>

                <h3 className="mt-2 text-2xl font-semibold">
                  ${revenue.toLocaleString()}
                </h3>
              </div>

              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <DollarSign size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            Toolbar
        ========================================= */}

        <div className="sticky top-4 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder={t.productsPage.toolbar.searchPlaceholder}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-11 pl-11 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500"
              />
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 flex-1 sm:flex-none min-w-[120px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="all">{t.productsPage.toolbar.allStatus}</option>

                <option value="Active">{t.productsPage.toolbar.active}</option>

                <option value="Out of Stock">
                  {t.productsPage.toolbar.outOfStock}
                </option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 flex-1 sm:flex-none min-w-[120px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="name">{t.productsPage.toolbar.sort.name}</option>

                <option value="price">
                  {t.productsPage.toolbar.sort.price}
                </option>

                <option value="stock">
                  {t.productsPage.toolbar.sort.stock}
                </option>

                <option value="status">
                  {t.productsPage.toolbar.sort.status}
                </option>
              </select>

              <button
                onClick={(e) => {
                  e.stopPropagation();

                  setSearch("");
                  setStatusFilter("all");
                  setSortBy("name");
                  setCurrentPage(1);
                }}
                title={t.productsPage.toolbar.resetFilters}
                className="h-11 w-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center text-slate-500"
              >
                <RotateCcw size={16} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleExport();
                }}
                className="h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-sm font-medium flex items-center justify-center gap-2"
              >
                <Download size={16} />

                <span className="hidden sm:inline">
                  {t.productsPage.toolbar.export}
                </span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAddModal(true);
                }}
                className="h-11 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Plus size={17} />

                {t.productsPage.toolbar.addProduct}
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-center justify-between px-1">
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

        {/* =========================================
            Products
        ========================================= */}

        <div>
          {/* ================= MOBILE ================= */}

          <div className="grid grid-cols-1 gap-3 md:hidden">
            {currentProducts.length === 0 ? (
              <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <Package
                  size={40}
                  className="text-slate-300 dark:text-slate-700 mb-3 mx-auto"
                />

                <h3 className="font-semibold text-sm">
                  {t.productsPage.empty.title}
                </h3>
              </div>
            ) : (
              currentProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Product Header */}
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <img
                        src={product.image}
                        alt=""
                        className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                              {product.name}
                            </h3>

                            <p className="text-[11px] text-slate-400 mt-1">
                              ID #{product.id}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${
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

                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[11px] px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                            {product.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Customer */}
                    {product.customerId ? (
                      <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-sm">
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
                    <div className="p-3">
                      <p className="text-[10px] uppercase text-slate-400 font-medium">
                        {t.productsPage.mobile.price}
                      </p>

                      <p className="font-bold text-sm mt-1 text-slate-900 dark:text-white">
                        {product.price}
                      </p>
                    </div>

                    <div className="p-3 border-x border-slate-100 dark:border-slate-800">
                      <p className="text-[10px] uppercase text-slate-400 font-medium">
                        {t.productsPage.mobile.stock}
                      </p>

                      <p className="font-semibold text-sm mt-1 text-slate-700 dark:text-slate-200">
                        {product.stock}
                      </p>
                    </div>

                    <div className="p-3">
                      <p className="text-[10px] uppercase text-slate-400 font-medium">
                        Updated
                      </p>

                      <p className="font-medium text-xs mt-1 text-slate-600 dark:text-slate-300 truncate">
                        {product.updated || "-"}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium transition flex items-center justify-center gap-1.5"
                    >
                      <Eye size={14} />
                      {t.productsPage.buttons.view}
                    </button>

                    <button
                      onClick={() => handleEditProduct(product)}
                      className="h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 text-xs font-medium transition flex items-center justify-center gap-1.5"
                    >
                      <Pencil size={14} />
                      {t.productsPage.buttons.edit}
                    </button>

                    <button
                      onClick={() => setProductToDelete(product)}
                      className="h-9 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-medium transition flex items-center justify-center gap-1.5"
                    >
                      <Trash2 size={14} />
                      {t.productsPage.buttons.delete}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ================= DESKTOP ================= */}

          <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <div className="overflow-x-auto rounded-2xl">
              <table className="w-full border-collapse text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.product}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.category}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Customer
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.price}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.stock}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.status}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {t.productsPage.table.updated}
                    </th>

                    <th className="px-5 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right">
                      {t.productsPage.table.actions}
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {currentProducts.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="py-20 text-center">
                        <Package
                          size={40}
                          className="text-slate-300 dark:text-slate-700 mb-3 mx-auto"
                        />

                        <h3 className="font-semibold text-sm">
                          {t.productsPage.empty.title}
                        </h3>
                      </td>
                    </tr>
                  ) : (
                    currentProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="group hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                      >
                        {/* Product */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3 min-w-[190px]">
                            <img
                              src={product.image}
                              alt=""
                              className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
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
                          <span className="inline-flex px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                            {product.category}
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
                              onClick={(e) => toggleActionMenu(e, product.id)}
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

        {activeMenu && menuPosition && (
          <div
            className="fixed z-[100] w-36 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl"
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const product = products.find((item) => item.id === activeMenu);

              if (!product) return null;

              return (
                <>
                  <button
                    onClick={() => {
                      setSelectedProduct(product);
                      setActiveMenu(null);
                      setMenuPosition(null);
                    }}
                    className="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <Eye size={14} />

                    {t.productsPage.buttons.view}
                  </button>

                  <button
                    onClick={() => {
                      handleEditProduct(product);
                      setActiveMenu(null);
                      setMenuPosition(null);
                    }}
                    className="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 transition"
                  >
                    <Pencil size={14} />

                    {t.productsPage.buttons.edit}
                  </button>

                  <button
                    onClick={() => {
                      setProductToDelete(product);
                      setActiveMenu(null);
                      setMenuPosition(null);
                    }}
                    className="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition"
                  >
                    <Trash2 size={14} />

                    {t.productsPage.buttons.delete}
                  </button>
                </>
              );
            })()}
          </div>
        )}

        {/* =========================================
            Pagination
        ========================================= */}

        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed text-sm shadow-sm"
          >
            ←
          </button>

          <span className="text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl shadow-sm">
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={indexOfLast >= sortedProducts.length}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed text-sm shadow-sm"
          >
            →
          </button>
        </div>
      </div>

      {/* =========================================
          ADD MODAL
      ========================================= */}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div
            className="w-full max-w-md p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-semibold">
                  {t.productsPage.modals.addProduct.title}
                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  Add a new product to your inventory
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <input
                placeholder={t.productsPage.modals.addProduct.productName}
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    name: e.target.value,
                  })
                }
                className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
              />

              <input
                placeholder={t.productsPage.modals.addProduct.category}
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    category: e.target.value,
                  })
                }
                className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
              />

              <input
                placeholder={t.productsPage.modals.addProduct.price}
                type="number"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    price: e.target.value,
                  })
                }
                className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
              />

              <input
                placeholder={t.productsPage.modals.addProduct.stock}
                type="number"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    stock: e.target.value,
                  })
                }
                className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
              />

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium block">
                  {t.productsPage.modals.addProduct.productImage}
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (!file) return;

                    const reader = new FileReader();

                    reader.onloadend = () => setImagePreview(reader.result);

                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-slate-800 dark:file:text-slate-300"
                />
              </div>

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="preview"
                  className="w-full h-36 object-cover rounded-xl border border-slate-200 dark:border-slate-700 mt-2"
                />
              )}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium"
              >
                {t.productsPage.modals.addProduct.cancel}
              </button>

              <button
                onClick={handleAddProduct}
                disabled={
                  !newProduct.name ||
                  !newProduct.category ||
                  !newProduct.price ||
                  !newProduct.stock
                }
                className="px-5 h-11 text-sm rounded-xl bg-indigo-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.productsPage.modals.addProduct.save}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          VIEW MODAL
      ========================================= */}

      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedProduct.image}
              alt=""
              className="w-full h-40 object-cover rounded-2xl mb-4 border border-slate-100 dark:border-slate-800"
            />

            <div className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {selectedProduct.name}
                  </h2>

                  <p className="text-xs text-slate-400 mt-1">
                    {t.productsPage.table.id}: {selectedProduct.id}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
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

              <div className="grid grid-cols-2 gap-y-3 text-slate-500 dark:text-slate-400">
                <div>{t.productsPage.table.category}:</div>

                <div className="text-slate-900 dark:text-white font-medium text-right">
                  {selectedProduct.category}
                </div>

                {selectedProduct.customerId && (
                  <>
                    <div>Customer:</div>

                    <div className="text-slate-900 dark:text-white font-medium text-right">
                      {selectedProduct.customerName || "Customer"}

                      {selectedProduct.customerEmail && (
                        <div className="text-[10px] text-slate-400 font-normal mt-0.5">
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

                <div>{t.productsPage.modals.viewProduct.stockQuantity}:</div>

                <div className="text-slate-900 dark:text-white font-medium text-right">
                  {selectedProduct.stock} {t.productsPage.table.items}
                </div>

                <div>{t.productsPage.modals.viewProduct.lastUpdated}:</div>

                <div className="text-slate-900 dark:text-white text-xs text-right">
                  {selectedProduct.updated || "-"}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedProduct(null)}
              className="w-full h-11 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium mt-6 text-sm transition"
            >
              {t.productsPage.modals.viewProduct.close}
            </button>
          </div>
        </div>
      )}

      {/* =========================================
          EDIT MODAL
      ========================================= */}

      {editingProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div
            className="w-full max-w-md p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-semibold">
                {t.productsPage.modals.editProduct.title}
              </h2>

              <button
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="space-y-1">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.name}
                </label>

                <input
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      name: e.target.value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.category}
                </label>

                <input
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.price}
                </label>

                <input
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: e.target.value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.stock}
                </label>

                <input
                  type="number"
                  value={editingProduct.stock}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stock: Number(e.target.value),
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">
                  {t.productsPage.modals.editProduct.statusOverride}
                </label>

                <select
                  value={editingProduct.status}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      status: e.target.value,
                    })
                  }
                  className="w-full h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none"
                >
                  <option value="Active">{t.productsPage.status.active}</option>

                  <option value="Out of Stock">
                    {t.productsPage.status.outOfStock}
                  </option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setEditingProduct(null)}
                className="px-4 h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium"
              >
                {t.productsPage.modals.editProduct.cancel}
              </button>

              <button
                onClick={handleSaveEdit}
                className="px-5 h-11 text-sm rounded-xl bg-indigo-600 text-white font-medium"
              >
                {t.productsPage.modals.editProduct.saveChanges}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          DELETE MODAL
      ========================================= */}

      {productToDelete && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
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

            <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
              {t.productsPage.modals.deleteProduct.message.replace(
                "{name}",
                productToDelete.name,
              )}
            </p>

            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setProductToDelete(null)}
                className="flex-1 h-11 text-sm rounded-xl border border-slate-200 dark:border-slate-700 font-medium"
              >
                {t.productsPage.modals.deleteProduct.cancel}
              </button>

              <button
                onClick={() => handleDeleteProduct(productToDelete.id)}
                className="flex-1 h-11 text-sm rounded-xl bg-red-600 text-white font-medium transition hover:bg-red-700"
              >
                {t.productsPage.modals.deleteProduct.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Products;