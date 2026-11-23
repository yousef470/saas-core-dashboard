import { Link, useParams } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useMemo, useState } from "react";
import { User } from "lucide-react";

import useTheme from "../hooks/useTheme";
import { getCustomers } from "../services/crmService";
import { getProducts, updateProduct } from "../services/productService";
import { getPricing } from "../services/pricingService";

import {
  getCustomerServices,
  addCustomerService,
  updateCustomerService,
  deleteCustomerService,
} from "../services/customerServiceService";

import {
  getCustomerProjects,
  addCustomerProject,
  updateCustomerProject,
  deleteCustomerProject,
} from "../services/customerProjectService";

import {
  getCustomerProductSales,
  addCustomerProductSale,
} from "../services/customerProductSaleService";

import CustomerWorkspaceHeader from "../components/dashboard-pages/crm/customer-workspace/CustomerWorkspaceHeader";
import CustomerWorkspaceInfo from "../components/dashboard-pages/crm/customer-workspace/CustomerWorkspaceInfo";
import CustomerWorkspaceStats from "../components/dashboard-pages/crm/customer-workspace/CustomerWorkspaceStats";
import CustomerProducts from "../components/dashboard-pages/crm/customer-workspace/CustomerProducts";
import CustomerProductSales from "../components/dashboard-pages/crm/customer-workspace/CustomerProductSales";
import CustomerServices from "../components/dashboard-pages/crm/customer-workspace/CustomerServices";
import CustomerProjects from "../components/dashboard-pages/crm/customer-workspace/CustomerProjects";
import CustomerDocuments from "../components/dashboard-pages/crm/customer-workspace/CustomerDocuments";
import CustomerTeam from "../components/dashboard-pages/crm/customer-workspace/CustomerTeam";

import CustomerServiceModal from "../components/dashboard-pages/crm/customer-workspace/modals/CustomerServiceModal";
import CustomerProjectModal from "../components/dashboard-pages/crm/customer-workspace/modals/CustomerProjectModal";
import CustomerProductSaleModal from "../components/dashboard-pages/crm/customer-workspace/modals/CustomerProductSaleModal";

export default function CustomerWorkspace() {
  const { customerId } = useParams();
  const { lang } = useTheme();
  const { users, user } = useAuth();

  const customers = useMemo(() => getCustomers(), []);
  const products = useMemo(() => getProducts(), []);
  const pricingPlans = useMemo(() => getPricing(), []);

  const [workspaceProducts, setWorkspaceProducts] = useState(products);

  const [productSales, setProductSales] = useState(() =>
    getCustomerProductSales(),
  );

  const [services, setServices] = useState(() => getCustomerServices());

  const [projects, setProjects] = useState(() => getCustomerProjects());

  // -----------------------------
  // Product Sale
  // -----------------------------

  const [showProductSaleModal, setShowProductSaleModal] = useState(false);

  const [selectedSaleProduct, setSelectedSaleProduct] = useState(null);

  const [saleForm, setSaleForm] = useState({
    productId: "",
    quantity: "1",
    unitPrice: "",
    paymentMethod: "",
    notes: "",
  });

  // -----------------------------
  // Project State
  // -----------------------------

  const [showProjectModal, setShowProjectModal] = useState(false);

  const [editingProject, setEditingProject] = useState(null);

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    status: "active",
    startDate: "",
    endDate: "",
    progress: 0,
    notes: "",
  });

  // -----------------------------
  // Service State
  // -----------------------------

  const [showServiceModal, setShowServiceModal] = useState(false);

  const [editingService, setEditingService] = useState(null);

  const [serviceForm, setServiceForm] = useState({
    name: "",
    description: "",
    price: "",
    status: "active",
    startDate: "",
    endDate: "",
    notes: "",
  });

  const customer = useMemo(() => {
    return customers.find((item) => String(item.id) === String(customerId));
  }, [customers, customerId]);

  // -----------------------------
  // Customer Account
  // -----------------------------
  // Prefer the stable accountUserId link.
  // Fallback to email for older CRM records.

  const customerUser = useMemo(() => {
    if (!customer) return null;

    if (customer.accountUserId) {
      const linkedUser = users.find(
        (item) => String(item.id) === String(customer.accountUserId),
      );

      if (linkedUser) {
        return linkedUser;
      }
    }

    const customerEmail = String(customer.email || "")
      .trim()
      .toLowerCase();

    return (
      users.find(
        (item) =>
          String(item?.email || "")
            .trim()
            .toLowerCase() === customerEmail,
      ) || null
    );
  }, [users, customer]);

  const customerServices = useMemo(() => {
    if (!customerUser) return [];

    return services.filter(
      (service) => String(service.customerId) === String(customerUser.id),
    );
  }, [services, customerUser]);

  const customerProjects = useMemo(() => {
    if (!customerUser) return [];

    return projects.filter(
      (project) => String(project.customerId) === String(customerUser.id),
    );
  }, [projects, customerUser]);

  const customerProducts = useMemo(() => {
    if (!customerUser) return [];

    return workspaceProducts.filter(
      (product) => String(product.customerId) === String(customerUser.id),
    );
  }, [workspaceProducts, customerUser]);

  const customerProductSales = useMemo(() => {
    if (!customerUser) return [];

    return productSales.filter(
      (sale) => String(sale.customerId) === String(customerUser.id),
    );
  }, [productSales, customerUser]);

  // -----------------------------
  // Product Sale
  // -----------------------------

  const handleOpenProductSale = (product) => {
    const stock = Number(product.stock || 0);

    if (stock <= 0) {
      return;
    }

    const defaultPrice =
      Number(String(product.price || "0").replace("$", "")) || 0;

    setSelectedSaleProduct(product);

    setSaleForm({
      productId: String(product.id),
      quantity: "1",
      unitPrice: String(defaultPrice),
      paymentMethod: "",
      notes: "",
    });

    setShowProductSaleModal(true);
  };

  const handleCloseProductSale = () => {
    setShowProductSaleModal(false);
    setSelectedSaleProduct(null);

    setSaleForm({
      productId: "",
      quantity: "1",
      unitPrice: "",
      paymentMethod: "",
      notes: "",
    });
  };

  const handleProductSaleSubmit = (e) => {
    e.preventDefault();

    if (!customerUser || !selectedSaleProduct) {
      return;
    }

    const quantity = Number(saleForm.quantity);
    const unitPrice = Number(saleForm.unitPrice);

    const currentStock = Number(selectedSaleProduct.stock || 0);

    if (!Number.isFinite(quantity) || quantity <= 0) {
      return;
    }

    if (quantity > currentStock) {
      window.alert(
        lang === "ar"
          ? "الكمية المطلوبة أكبر من المخزون المتاح."
          : "The requested quantity exceeds the available stock.",
      );

      return;
    }

    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return;
    }

    if (!saleForm.paymentMethod) {
      window.alert(
        lang === "ar"
          ? "يرجى اختيار طريقة الدفع."
          : "Please select a payment method.",
      );

      return;
    }

    const total = quantity * unitPrice;
    const now = new Date().toISOString();

    // -----------------------------
    // Save Sale
    // -----------------------------

    addCustomerProductSale({
      customerId: customerUser.id,
      customerName:
        customerUser.name || customer?.name || customer?.fullName || "",
      customerEmail: customerUser.email || customer?.email || "",
      productId: selectedSaleProduct.id,
      productName: selectedSaleProduct.name,
      quantity,
      unitPrice,
      total,
      paymentMethod: saleForm.paymentMethod,
      soldAt: now,
      notes: saleForm.notes.trim(),
    });

    setProductSales(getCustomerProductSales());

    // -----------------------------
    // Update Product Stock
    // -----------------------------

    const updatedProduct = {
      ...selectedSaleProduct,
      stock: currentStock - quantity,
      status: currentStock - quantity > 0 ? "Active" : "Out of Stock",
      updated: new Date().toLocaleDateString(),
    };

    updateProduct(updatedProduct);

    // -----------------------------
    // Refresh Workspace Products
    // -----------------------------

    setWorkspaceProducts(getProducts());

    handleCloseProductSale();
  };

  // -----------------------------
  // Services
  // -----------------------------

  const resetServiceForm = () => {
    setServiceForm({
      name: "",
      description: "",
      price: "",
      status: "active",
      startDate: "",
      endDate: "",
      notes: "",
    });

    setEditingService(null);
  };

  const handleOpenAddService = () => {
    resetServiceForm();
    setShowServiceModal(true);
  };

  const handleOpenEditService = (service) => {
    setEditingService(service);

    setServiceForm({
      name: service.name || "",
      description: service.description || "",
      price: service.price ?? "",
      status: service.status || "active",
      startDate: service.startDate || "",
      endDate: service.endDate || "",
      notes: service.notes || "",
    });

    setShowServiceModal(true);
  };

  const handleCloseServiceModal = () => {
    setShowServiceModal(false);
    resetServiceForm();
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();

    if (!customerUser || !serviceForm.name.trim()) {
      return;
    }

    if (editingService) {
      const updatedService = updateCustomerService({
        ...editingService,
        ...serviceForm,
        name: serviceForm.name.trim(),
        description: serviceForm.description.trim(),
        notes: serviceForm.notes.trim(),
        price: Number(serviceForm.price) || 0,
        customerId: customerUser.id,
      });

      setServices(getCustomerServices());

      if (!updatedService) {
        return;
      }
    } else {
      addCustomerService({
        customerId: customerUser.id,
        customerName: customerUser.name || customer.name || "",
        customerEmail: customerUser.email || customer.email || "",
        name: serviceForm.name.trim(),
        description: serviceForm.description.trim(),
        price: Number(serviceForm.price) || 0,
        status: serviceForm.status,
        startDate: serviceForm.startDate,
        endDate: serviceForm.endDate,
        notes: serviceForm.notes.trim(),
      });

      setServices(getCustomerServices());
    }

    handleCloseServiceModal();
  };

  const handleDeleteService = (serviceId) => {
    const confirmed = window.confirm(
      lang === "ar"
        ? "هل أنت متأكد من حذف هذه الخدمة؟"
        : "Are you sure you want to delete this service?",
    );

    if (!confirmed) return;

    deleteCustomerService(serviceId);
    setServices(getCustomerServices());
  };

  // -----------------------------
  // Projects
  // -----------------------------

  const resetProjectForm = () => {
    setProjectForm({
      name: "",
      description: "",
      status: "active",
      startDate: "",
      endDate: "",
      progress: 0,
      notes: "",
    });

    setEditingProject(null);
  };

  const handleOpenAddProject = () => {
    resetProjectForm();
    setShowProjectModal(true);
  };

  const handleOpenEditProject = (project) => {
    setEditingProject(project);

    setProjectForm({
      name: project.name || "",
      description: project.description || "",
      status: project.status || "active",
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      progress: project.progress ?? 0,
      notes: project.notes || "",
    });

    setShowProjectModal(true);
  };

  const handleCloseProjectModal = () => {
    setShowProjectModal(false);
    resetProjectForm();
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();

    if (!customerUser || !projectForm.name.trim()) {
      return;
    }

    if (editingProject) {
      const updatedProject = updateCustomerProject({
        ...editingProject,
        ...projectForm,
        name: projectForm.name.trim(),
        description: projectForm.description.trim(),
        progress: Math.min(100, Math.max(0, Number(projectForm.progress) || 0)),
        notes: projectForm.notes.trim(),
        customerId: customerUser.id,
      });

      setProjects(getCustomerProjects());

      if (!updatedProject) {
        return;
      }
    } else {
      addCustomerProject({
        customerId: customerUser.id,
        customerName: customerUser.name || customer.name || "",
        customerEmail: customerUser.email || customer.email || "",
        name: projectForm.name.trim(),
        description: projectForm.description.trim(),
        status: projectForm.status,
        startDate: projectForm.startDate,
        endDate: projectForm.endDate,
        progress: Math.min(100, Math.max(0, Number(projectForm.progress) || 0)),
        notes: projectForm.notes.trim(),
      });

      setProjects(getCustomerProjects());
    }

    handleCloseProjectModal();
  };

  const handleDeleteProject = (projectId) => {
    const confirmed = window.confirm(
      lang === "ar"
        ? "هل أنت متأكد من حذف هذا المشروع؟"
        : "Are you sure you want to delete this project?",
    );

    if (!confirmed) return;

    deleteCustomerProject(projectId);
    setProjects(getCustomerProjects());
  };

  // -----------------------------
  // Plan
  // -----------------------------

  const getPlanName = (planId) => {
    const plan = pricingPlans.find((item) => item.id === planId);

    if (!plan) return planId || "-";

    if (plan.name && typeof plan.name === "object") {
      return plan.name[lang] || plan.name.en || plan.name.ar || "-";
    }

    return plan.name || "-";
  };

  // -----------------------------
  // Customer Not Found
  // -----------------------------

  if (!customer) {
    return (
      <div className="p-6">
        <div
          className="
            min-h-[400px]
            flex
            flex-col
            items-center
            justify-center
            text-center
            rounded-3xl
            border
            border-slate-200
            dark:border-slate-800
            bg-white
            dark:bg-slate-900
          "
        >
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <User size={26} className="text-slate-400" />
          </div>

          <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
            {lang === "ar" ? "العميل غير موجود" : "Customer not found"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {lang === "ar"
              ? "تعذر العثور على بيانات هذا العميل."
              : "We couldn't find this customer's information."}
          </p>

          <Link
            to="/dashboard/crm"
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              px-4
              h-10
              rounded-xl
              bg-indigo-600
              text-white
              text-sm
              font-medium
              hover:bg-indigo-700
              transition
            "
          >
            {lang === "ar" ? (
              <>
                العودة إلى العملاء
                <span>→</span>
              </>
            ) : (
              <>
                <span>←</span>
                Back to Customers
              </>
            )}
          </Link>
        </div>
      </div>
    );
  }

  const planName = getPlanName(customer.plan);

  return (
    <div className="p-4 sm:p-6 pb-10">
      {/* Layout Sections Stack */}
      <div className="space-y-6">
        <CustomerWorkspaceHeader
          customer={customer}
          lang={lang}
          planName={planName}
        />

        <CustomerWorkspaceInfo
          customer={customer}
          customerUser={customerUser}
          lang={lang}
        />

        <CustomerTeam
          customer={customer}
          users={users}
          currentUser={user}
          lang={lang}
        />

        <CustomerWorkspaceStats
          customer={customer}
          customerProducts={customerProducts}
          lang={lang}
        />

        <CustomerProducts
          customerProducts={customerProducts}
          lang={lang}
          onRecordSale={handleOpenProductSale}
        />

        <CustomerProductSales productSales={customerProductSales} lang={lang} />

        <CustomerServices
          customerServices={customerServices}
          customerUser={customerUser}
          lang={lang}
          onAdd={handleOpenAddService}
          onEdit={handleOpenEditService}
          onDelete={handleDeleteService}
        />

        <CustomerProjects
          customerProjects={customerProjects}
          customerUser={customerUser}
          lang={lang}
          onAdd={handleOpenAddProject}
          onEdit={handleOpenEditProject}
          onDelete={handleDeleteProject}
        />

        <CustomerDocuments lang={lang} />
      </div>
      {/* Modals placed outside space-y to prevent margin offset and blur constraints */}
      <CustomerServiceModal
        show={showServiceModal}
        customer={customer}
        lang={lang}
        editingService={editingService}
        serviceForm={serviceForm}
        setServiceForm={setServiceForm}
        onClose={handleCloseServiceModal}
        onSubmit={handleServiceSubmit}
      />

      <CustomerProjectModal
        show={showProjectModal}
        customer={customer}
        lang={lang}
        editingProject={editingProject}
        projectForm={projectForm}
        setProjectForm={setProjectForm}
        onClose={handleCloseProjectModal}
        onSubmit={handleProjectSubmit}
      />

      <CustomerProductSaleModal
        show={showProductSaleModal}
        customer={customer}
        products={customerProducts}
        lang={lang}
        saleForm={saleForm}
        setSaleForm={setSaleForm}
        onClose={handleCloseProductSale}
        onSubmit={handleProductSaleSubmit}
      />
    </div>
  );
}
