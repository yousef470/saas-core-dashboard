import { useState, useEffect } from "react";
import useTheme from "../hooks/useTheme";
import { getCustomers } from "../services/crmService";
import { getPricing } from "../services/pricingService";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

import {
  notifyCustomerSubscriptionChanged,
} from "../services/notificationService";

import { mockAdminDashboardData } from "../data/mockAdminDashboardData";

import CRMHeader from "../components/dashboard-pages/crm/CRMHeader";
import CRMStats from "../components/dashboard-pages/crm/CRMStats";
import CRMFilters from "../components/dashboard-pages/crm/CRMFilters";
import CRMCustomersHeader from "../components/dashboard-pages/crm/CRMCustomersHeader";
import CRMCustomersGrid from "../components/dashboard-pages/crm/CRMCustomersGrid";
import CRMPagination from "../components/dashboard-pages/crm/CRMPagination";
import AddCustomerModal from "../components/dashboard-pages/crm/AddCustomerModal";
import EditCustomerModal from "../components/dashboard-pages/crm/EditCustomerModal";
import CustomerDetailsDrawer from "../components/dashboard-pages/crm/CustomerDetailsDrawer";
import DeleteCustomerModal from "../components/dashboard-pages/crm/DeleteCustomerModal";

function CRM() {
  const { t } = useTheme();
  const navigate = useNavigate();

  const { addCustomer, user, isGuest } = useAuth();

  const isGuestAdmin =
    isGuest &&
    user?.accountType === "owner" &&
    user?.isDemo === true;

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  // =========================================
  // PRICING PLANS
  // =========================================

  const [pricingPlans] = useState(() =>
    isGuestAdmin
      ? [...mockAdminDashboardData.pricing]
      : getPricing(),
  );

  const customersPerPage = 6;

  const [isModalOpen, setIsModalOpen] = useState(false);

  // =========================================
  // CUSTOMERS
  // =========================================

  const [customers, setCustomers] = useState(() => {
    if (isGuestAdmin) {
      return mockAdminDashboardData.customers.map((customer) => ({
        ...customer,
      }));
    }

    const savedData = getCustomers();

    if (savedData.length === 0) {
      return [];
    }

    const migrated = savedData.map((customer) => {
      if (customer.createdAt) {
        return customer;
      }

      const now = new Date();

      return {
        ...customer,
        createdAt: now.toISOString(),
        month: now.toLocaleString("en-US", {
          month: "short",
        }),
        year: now.getFullYear(),
      };
    });

    localStorage.setItem(
      "crm_customers",
      JSON.stringify(migrated),
    );

    return migrated;
  });

  // =========================================
  // FORM DATA
  // =========================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    plan: "",
    status: "active",
    paymentMethod: "Visa",
  });

  const [editFormData, setEditFormData] = useState(null);

  // =========================================
  // HELPERS
  // =========================================

  const getNextBillingDate = () => {
    const date = new Date();

    date.setMonth(date.getMonth() + 1);

    return date.toISOString();
  };

  const getPlanById = (planId) => {
    return pricingPlans.find((plan) => plan.id === planId);
  };

  const getPlanName = (planId) => {
    const plan = getPlanById(planId);

    if (!plan) {
      return planId || "";
    }

    if (plan.name && typeof plan.name === "object") {
      return plan.name.en || plan.name.ar || "";
    }

    return plan.name || "";
  };

  const getRevenueByPlan = (planId) => {
    const plan = getPlanById(planId);

    if (!plan) {
      return 0;
    }

    return Number(plan.price || 0);
  };

  // =========================================
  // SAVE CUSTOMERS
  // =========================================

  useEffect(() => {
    if (isGuestAdmin) {
      return;
    }

    localStorage.setItem(
      "crm_customers",
      JSON.stringify(customers),
    );
  }, [customers, isGuestAdmin]);

  // =========================================
  // CUSTOMER SYNC
  // =========================================

  useEffect(() => {
    if (isGuestAdmin) {
      return;
    }

    const handleCustomersUpdated = () => {
      const freshCustomers = getCustomers();

      setCustomers(freshCustomers);
    };

    window.addEventListener(
      "crm:customers-updated",
      handleCustomersUpdated,
    );

    return () => {
      window.removeEventListener(
        "crm:customers-updated",
        handleCustomersUpdated,
      );
    };
  }, [isGuestAdmin]);

  // =========================================
  // ADD CUSTOMER
  // =========================================

  const handleAddUser = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.plan
    ) {
      return;
    }

    let accountUserId = null;

    // Real accounts use the existing authentication flow.
    if (!isGuestAdmin) {
      const accountResult = addCustomer({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone || "",
        status:
          formData.status === "canceled"
            ? "Suspended"
            : "Active",
      });

      if (!accountResult?.success) {
        console.error(
          "Failed to create customer account:",
          accountResult?.message,
        );

        return;
      }

      accountUserId = accountResult.user.id;
    }

    const now = new Date();
    const planRevenue = getRevenueByPlan(formData.plan);

    const newUser = {
      ...formData,

      id: isGuestAdmin
        ? `guest-customer-${Date.now()}`
        : Date.now(),

      phone: formData.phone || "-",
      company: formData.company || "-",

      revenue: planRevenue,
      subscriptionPrice: planRevenue,

      subscriptionStatus:
        formData.status === "active"
          ? "paid"
          : "pending",

      nextBillingDate: getNextBillingDate(),

      invoiceId: `INV-${Math.floor(
        Math.random() * 999999,
      )}`,

      notes: "",

      date: now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),

      createdAt: now.toISOString(),

      month: now.toLocaleString("en-US", {
        month: "short",
      }),

      year: now.getFullYear(),

      accountUserId,
    };

    // Password must never be stored in CRM data.
    delete newUser.password;

    setCustomers((prev) => [newUser, ...prev]);

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      company: "",
      plan: "",
      status: "active",
      paymentMethod: "Visa",
    });

    setCurrentPage(1);
    setIsModalOpen(false);
  };

  // =========================================
  // EDIT CUSTOMER
  // =========================================

  const handleEditSubmit = (e) => {
    e.preventDefault();

    if (!editFormData) {
      return;
    }

    updateCustomer(editFormData);
  };

  // =========================================
  // PLAN STYLE
  // =========================================

  const getPlanStyle = (planId) => {
    const planName = getPlanName(planId).toLowerCase();

    if (planName.includes("enterprise")) {
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20";
    }

    if (planName.includes("pro")) {
      return "bg-slate-200/40 dark:bg-slate-700/30 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20";
    }

    return "bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20";
  };

  // =========================================
  // STATUS STYLE
  // =========================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "active":
        return "bg-emerald-500/10 text-emerald-500";

      case "pending":
        return "bg-yellow-500/10 text-yellow-500";

      case "canceled":
        return "bg-red-500/10 text-red-500";

      default:
        return "bg-slate-500/10 text-slate-500";
    }
  };

  // =========================================
  // CUSTOMER STATISTICS
  // =========================================

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.status === "active",
  ).length;

  const enterpriseCustomers = customers.filter(
    (customer) =>
      getPlanName(customer.plan).toLowerCase().includes("enterprise"),
  ).length;

  const totalRevenue = customers
    .filter((customer) => customer.status === "active")
    .reduce(
      (sum, customer) => sum + Number(customer.revenue || 0),
      0,
    );

  // =========================================
  // FILTER CUSTOMERS
  // =========================================

  const filteredCustomers = customers.filter((customer) => {
    const customerName = String(
      customer.name || customer.fullName || "",
    ).toLowerCase();

    const customerEmail = String(
      customer.email || "",
    ).toLowerCase();

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      customerName.includes(search) ||
      customerEmail.includes(search);

    const matchesStatus =
      statusFilter === "all" ||
      customer.status === statusFilter;

    const matchesPlan =
      planFilter === "all" ||
      customer.plan === planFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPlan
    );
  });

  // =========================================
  // PAGINATION
  // =========================================

  const totalPages = Math.ceil(
    filteredCustomers.length / customersPerPage,
  );

  const safeCurrentPage =
    totalPages === 0
      ? 1
      : Math.min(currentPage, totalPages);

  const indexOfLastCustomer =
    safeCurrentPage * customersPerPage;

  const indexOfFirstCustomer =
    indexOfLastCustomer - customersPerPage;

  const currentCustomers = filteredCustomers.slice(
    indexOfFirstCustomer,
    indexOfLastCustomer,
  );

  // =========================================
  // DELETE CUSTOMER
  // =========================================

  const deleteCustomer = (id) => {
    const customer = customers.find(
      (item) => item.id === id,
    );

    if (!customer) {
      return;
    }

    setCustomerToDelete(customer);
  };

  // =========================================
  // UPDATE CUSTOMER
  // =========================================

  const updateCustomer = (updatedCustomer) => {
    const previousCustomer = customers.find(
      (customer) => customer.id === updatedCustomer.id,
    );

    const previousPlan = previousCustomer?.plan || "";
    const newPlan = updatedCustomer?.plan || "";

    const planChanged =
      String(previousPlan) !== String(newPlan);

    const planRevenue = getRevenueByPlan(newPlan);

    const updated = {
      ...updatedCustomer,

      revenue: planRevenue,
      subscriptionPrice: planRevenue,

      subscriptionStatus:
        updatedCustomer.status === "active"
          ? "paid"
          : "pending",
    };

    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === updated.id
          ? updated
          : customer,
      ),
    );

    // Guest notifications must not target real users.
    if (!isGuestAdmin && planChanged) {
      notifyCustomerSubscriptionChanged({
        userId: previousCustomer?.accountUserId,
        email: previousCustomer?.email,
        previousPlan,
        newPlan,
        subscriptionStatus: updated.subscriptionStatus,
      });
    }

    setEditingCustomer(null);
    setEditFormData(null);
  };

  // =========================================
  // EXPORT CSV
  // =========================================

  const exportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Company",
      "Plan",
      "Revenue",
    ];

    const rows = customers.map((customer) => [
      customer.name || customer.fullName || "",
      customer.email || "",
      customer.company || "",
      getPlanName(customer.plan),
      customer.revenue || 0,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "customers.csv";

    a.click();

    window.URL.revokeObjectURL(url);
  };

  // =========================================
  // CLOSE MENU
  // =========================================

  useEffect(() => {
    const closeMenu = () => {
      setOpenMenu(null);
    };

    window.addEventListener("click", closeMenu);

    return () =>
      window.removeEventListener("click", closeMenu);
  }, []);

  // =========================================
  // RENDER
  // =========================================

  return (
    <div className="w-full min-w-0 animate-fade-in pb-6 sm:pb-10">
      <div className="w-full min-w-0 space-y-4 sm:space-y-6">
        <CRMHeader t={t} />

        <CRMStats
          t={t}
          totalCustomers={totalCustomers}
          activeCustomers={activeCustomers}
          enterpriseCustomers={enterpriseCustomers}
          totalRevenue={totalRevenue}
        />

        <CRMFilters
          t={t}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          planFilter={planFilter}
          setPlanFilter={setPlanFilter}
          pricingPlans={pricingPlans}
          getPlanName={getPlanName}
          setCurrentPage={setCurrentPage}
        />

        <CRMCustomersHeader
          t={t}
          filteredCustomers={filteredCustomers}
          exportCSV={exportCSV}
          onAddCustomer={() => setIsModalOpen(true)}
        />

        <CRMCustomersGrid
          t={t}
          customers={currentCustomers}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          setSelectedCustomer={setSelectedCustomer}
          setEditingCustomer={setEditingCustomer}
          setEditFormData={setEditFormData}
          deleteCustomer={deleteCustomer}
          onWorkspace={(customer) =>
            navigate(
              `/dashboard/crm/customer/${customer.id}`,
            )
          }
          getPlanName={getPlanName}
          getPlanStyle={getPlanStyle}
          getStatusStyle={getStatusStyle}
        />
      </div>

      <div className="w-full min-w-0">
        <CRMPagination
          t={t}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <AddCustomerModal
        t={t}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        setFormData={setFormData}
        pricingPlans={pricingPlans}
        getPlanName={getPlanName}
        onSubmit={handleAddUser}
      />

      <EditCustomerModal
        t={t}
        customer={editingCustomer}
        editFormData={editFormData}
        setEditFormData={setEditFormData}
        pricingPlans={pricingPlans}
        getPlanName={getPlanName}
        onSubmit={handleEditSubmit}
        onClose={() => {
          setEditingCustomer(null);
          setEditFormData(null);
        }}
      />

      <CustomerDetailsDrawer
        t={t}
        customer={selectedCustomer}
        getPlanName={getPlanName}
        onClose={() => setSelectedCustomer(null)}
      />

      <DeleteCustomerModal
        t={t}
        customer={customerToDelete}
        onClose={() => setCustomerToDelete(null)}
        onConfirm={() => {
          setCustomers((prev) =>
            prev.filter(
              (customer) =>
                customer.id !== customerToDelete.id,
            ),
          );

          setCurrentPage(1);
          setCustomerToDelete(null);
        }}
      />
    </div>
  );
}

export default CRM;