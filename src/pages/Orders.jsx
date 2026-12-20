import {
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";

import useTheme from "../hooks/useTheme";
import useAuth from "../hooks/useAuth";

import { motion } from "framer-motion";

import {
  getOrders,
  addOrder,
  updateOrder,
  deleteOrder,
} from "../services/orderService";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

import * as XLSX from "xlsx";

import OrdersStats from "../components/dashboard-pages/orders/OrdersStats";
import OrdersFilters from "../components/dashboard-pages/orders/OrdersFilters";
import OrderCard, {
  OrdersEmptyState,
} from "../components/dashboard-pages/orders/OrderCard";
import OrdersModals from "../components/dashboard-pages/orders/OrdersModals";
import OrdersPagination from "../components/dashboard-pages/orders/OrdersPagination";

function Orders() {
  const { t } = useTheme();
  const { user, isGuest } = useAuth();

  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [selectedOrders, setSelectedOrders] = useState([]);
  const [deleteModal, setDeleteModal] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  const [editModal, setEditModal] = useState(null);

  const dateInputRef = useRef(null);

  const [newOrder, setNewOrder] = useState({
    customer: "",
    email: "",
    total: "",
    status: "Pending",
    customerId: null,
    avatar: "",
  });

  const [orders, setOrders] = useState(() =>
    isGuestAdmin
      ? (mockAdminDashboardData.orders || []).map(
          (order) => ({ ...order }),
        )
      : getOrders(),
  );

  const [currentPage, setCurrentPage] = useState(1);

  // Existing customers
  const customers = useMemo(() => {
    if (!showAddModal) return [];

    if (isGuestAdmin) {
      return (mockAdminDashboardData.customers || []).map(
        (customer) => ({
          ...customer,
          name: customer.name || customer.fullName || "",
        }),
      );
    }

    try {
      const savedUsers = localStorage.getItem("saas_users");

      if (!savedUsers) return [];

      const parsedUsers = JSON.parse(savedUsers);

      if (!Array.isArray(parsedUsers)) {
        return [];
      }

      return parsedUsers.filter(
        (user) =>
          user?.accountType === "customer" &&
          user?.email,
      );
    } catch (error) {
      console.error(
        "Error loading customers for Orders:",
        error,
      );

      return [];
    }
  }, [showAddModal, isGuestAdmin]);

  // Save orders for real accounts only
  useEffect(() => {
    if (isGuestAdmin) return;

    localStorage.setItem(
      "orders",
      JSON.stringify(orders),
    );
  }, [orders, isGuestAdmin]);

  // Prevent background scrolling when a modal is open
  useEffect(() => {
    const hasOpenModal =
      showAddModal ||
      editModal ||
      deleteModal ||
      selectedOrder;

    document.body.style.overflow = hasOpenModal
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [
    showAddModal,
    editModal,
    deleteModal,
    selectedOrder,
  ]);

  // Search
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Status filter
  const handleStatusChangeFilter = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  // Export data
  const exportData = (
    selectedOrders.length > 0
      ? orders.filter((o) =>
          selectedOrders.includes(o.id),
        )
      : orders
  ).map((order) => ({
    "Order ID": order.id,
    Customer:
      order.customerName ||
      order.customer?.fullName ||
      order.customer,
    Email:
      order.customerEmail ||
      order.customer?.email ||
      order.email,
    Status: order.status,
    Total: order.total,
    Date: order.date || order.createdAt,
  }));

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(exportData);

    worksheet["!cols"] = [
      { wch: 15 },
      { wch: 25 },
      { wch: 30 },
      { wch: 15 },
      { wch: 15 },
      { wch: 20 },
    ];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Orders",
    );

    XLSX.writeFile(workbook, "orders.xlsx");
  };

  // Filtering and pagination
  const ordersPerPage = 6;

  const filteredOrders = orders.filter((o) => {
    const matchesStatus =
      statusFilter === "All" ||
      o.status === statusFilter;

    const customerName = String(
      o.customerName ||
        o.customer?.fullName ||
        o.customer ||
        "",
    );

    const customerEmail = String(
      o.customerEmail ||
        o.customer?.email ||
        o.email ||
        "",
    );

    const orderId = String(o.id || "");

    const matchesSearch =
      customerName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customerEmail
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      orderId
        .toLowerCase()
        .includes(search.toLowerCase());

    const orderDate = o.date
      ? String(o.date).slice(0, 10)
      : o.createdAt
        ? new Date(o.createdAt)
            .toISOString()
            .split("T")[0]
        : "";

    const matchesDate =
      !selectedDate ||
      orderDate === selectedDate;

    return (
      matchesStatus &&
      matchesSearch &&
      matchesDate
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ordersPerPage),
  );

  // Calculate a valid page without updating state inside an effect
  const effectiveCurrentPage = Math.min(
    currentPage,
    totalPages,
  );

  const startIndex =
    (effectiveCurrentPage - 1) * ordersPerPage;

  const currentOrders = filteredOrders.slice(
    startIndex,
    startIndex + ordersPerPage,
  );

  // Delete order
  const handleDeleteOrder = (id) => {
    setDeleteModal(
      orders.find((o) => o.id === id),
    );
  };

  // Bulk delete
  const handleBulkDelete = () => {
    if (selectedOrders.length === 0) return;

    const confirmed = window.confirm(
      `Delete ${selectedOrders.length} orders?`,
    );

    if (!confirmed) return;

    const updatedOrders = orders.filter(
      (o) => !selectedOrders.includes(o.id),
    );

    setOrders(updatedOrders);

    if (!isGuestAdmin) {
      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders),
      );
    }

    setSelectedOrders([]);
  };

  // Select existing customer
  const handleExistingCustomerChange = (e) => {
    const customerId = e.target.value;

    if (!customerId) {
      setNewOrder((prev) => ({
        ...prev,
        customerId: null,
        customer: "",
        email: "",
        avatar: "",
      }));

      return;
    }

    const selectedCustomer = customers.find(
      (customer) =>
        String(customer.id) === String(customerId),
    );

    if (!selectedCustomer) return;

    setNewOrder((prev) => ({
      ...prev,
      customerId: selectedCustomer.id,
      customer:
        selectedCustomer.name ||
        selectedCustomer.fullName ||
        "",
      email: selectedCustomer.email || "",
      avatar:
        selectedCustomer.avatar ||
        selectedCustomer.avatarUrl ||
        "",
    }));
  };

  // Add order
  const handleAddOrder = () => {
    if (!newOrder.customer || !newOrder.email) {
      return;
    }

    const order = {
      id: `#${Math.floor(Math.random() * 10000)}`,

      customer: newOrder.customer,
      email: newOrder.email,

      customerName: newOrder.customer,
      customerEmail: newOrder.email,

      customerId: newOrder.customerId || null,
      avatar: newOrder.avatar || "",

      total: newOrder.total.startsWith("$")
        ? newOrder.total
        : `$${newOrder.total}`,

      status: newOrder.status,

      date: new Date()
        .toISOString()
        .split("T")[0],
    };

    if (isGuestAdmin) {
      setOrders((prev) => [order, ...prev]);
    } else {
      setOrders(addOrder(order));
    }

    setCurrentPage(1);

    setNewOrder({
      customer: "",
      email: "",
      total: "",
      status: "Pending",
      customerId: null,
      avatar: "",
    });

    setShowAddModal(false);
  };

  // Update order
  const handleUpdateOrder = () => {
    const updatedData = {
      customer: editModal.customer,
      email: editModal.email,
      customerName: editModal.customer,
      customerEmail: editModal.email,
      total: editModal.total,
      status: editModal.status,
    };

    if (isGuestAdmin) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === editModal.id
            ? { ...order, ...updatedData }
            : order,
        ),
      );
    } else {
      setOrders(
        updateOrder(editModal.id, updatedData),
      );
    }

    setEditModal(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full min-w-0 p-3 sm:p-4 lg:p-6 max-w-[1600px] mx-auto"
    >
      <div className="space-y-5 sm:space-y-6 lg:space-y-8 min-w-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border-b border-slate-200/60 dark:border-white/10 pb-4 sm:pb-5">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-black tracking-normal bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent break-words">
              {t.ordersPage.title}
            </h1>

            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
              {t.ordersPage.subtitle}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <OrdersStats
          orders={orders}
          t={t}
        />

        {/* Filters and Actions */}
        <OrdersFilters
          t={t}
          search={search}
          handleSearchChange={handleSearchChange}
          statusFilter={statusFilter}
          handleStatusChangeFilter={
            handleStatusChangeFilter
          }
          selectedDate={selectedDate}
          setSelectedDate={(date) => {
            setSelectedDate(date);
            setCurrentPage(1);
          }}
          dateInputRef={dateInputRef}
          currentOrders={currentOrders}
          selectedOrders={selectedOrders}
          setSelectedOrders={setSelectedOrders}
          handleExport={handleExport}
          handleBulkDelete={handleBulkDelete}
          setShowAddModal={setShowAddModal}
        />

        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 min-w-0">
          {filteredOrders.length > 0 ? (
            currentOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                t={t}
                isChecked={selectedOrders.includes(
                  order.id,
                )}
                setSelectedOrders={setSelectedOrders}
                setSelectedOrder={setSelectedOrder}
                setEditModal={setEditModal}
                handleDeleteOrder={handleDeleteOrder}
              />
            ))
          ) : (
            <OrdersEmptyState t={t} />
          )}
        </div>

        {/* Modals */}
        <OrdersModals
          t={t}
          selectedOrder={selectedOrder}
          setSelectedOrder={setSelectedOrder}
          showAddModal={showAddModal}
          setShowAddModal={setShowAddModal}
          newOrder={newOrder}
          setNewOrder={setNewOrder}
          customers={customers}
          handleExistingCustomerChange={
            handleExistingCustomerChange
          }
          handleAddOrder={handleAddOrder}
          editModal={editModal}
          setEditModal={setEditModal}
          handleUpdateOrder={handleUpdateOrder}
          deleteModal={deleteModal}
          setDeleteModal={setDeleteModal}
          isGuestAdmin={isGuestAdmin}
          setOrders={setOrders}
          deleteOrder={deleteOrder}
          setSelectedOrders={setSelectedOrders}
        />

        {/* Pagination */}
        <OrdersPagination
          t={t}
          currentPage={effectiveCurrentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </motion.div>
  );
}

export default Orders;