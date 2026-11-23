import { notifyNewCustomer } from "./notificationService";

const CRM_STORAGE_KEY = "crm_customers";

export const getCustomers = () => {
  const saved = localStorage.getItem(CRM_STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error("Failed to parse CRM customers:", error);
    return [];
  }
};

export const upsertCustomer = (customerData) => {
  const customers = getCustomers();

  const email = customerData?.email?.trim().toLowerCase();

  if (!email) {
    console.warn("Cannot create CRM customer without email");
    return null;
  }

  const existingIndex = customers.findIndex(
    (customer) =>
      customer?.email?.trim().toLowerCase() === email
  );

  const now = new Date().toISOString();

  const customer = {
    id: customerData.id || `CRM-${Date.now()}`,
    accountUserId:
   customerData.accountUserId || "",

    fullName:
      customerData.fullName ||
      customerData.name ||
      "",

    name:
      customerData.fullName ||
      customerData.name ||
      "",

    email,

    phone: customerData.phone || "-",

    company: customerData.company || "-",

    country: customerData.country || "",

    city: customerData.city || "",

    zip: customerData.zip || "",

    plan: customerData.plan || "",

    planId: customerData.planId || "",

    revenue: Number(customerData.revenue) || 0,

    status: customerData.status || "active",

    invoiceId: customerData.invoiceId || "",

    orderId: customerData.orderId || "",

    transactionId: customerData.transactionId || "",

    paymentMethod:
      customerData.paymentMethod || "card",

    subscriptionStatus:
      customerData.subscriptionStatus || "paid",

    nextBillingDate:
      customerData.nextBillingDate || null,

    notes: customerData.notes || "",

    avatar:
      customerData.avatar ||
      `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`,

    // Customer assignment
    primaryEmployeeId:
      customerData.primaryEmployeeId || "",

    assignedEmployeeIds: Array.isArray(
      customerData.assignedEmployeeIds
    )
      ? customerData.assignedEmployeeIds
      : [],

    supportRoleId:
      customerData.supportRoleId || "",

    createdAt:
      customerData.createdAt || now,

    updatedAt: now,
  };

  if (existingIndex >= 0) {
    const updated = [...customers];

    updated[existingIndex] = {
      ...updated[existingIndex],
      ...customer,

      id: updated[existingIndex].id,

      createdAt:
        updated[existingIndex].createdAt ||
        customer.createdAt,

      updatedAt: now,
    };

    localStorage.setItem(
      CRM_STORAGE_KEY,
      JSON.stringify(updated)
    );

    window.dispatchEvent(
      new Event("crm:customers-updated")
    );

    return updated[existingIndex];
  }

  const updated = [customer, ...customers];

  localStorage.setItem(
    CRM_STORAGE_KEY,
    JSON.stringify(updated)
  );

  window.dispatchEvent(
    new Event("crm:customers-updated")
  );

  notifyNewCustomer({
    customerName: customer.fullName,
    email: customer.email,
    planName: customer.plan,
  });

  return customer;
};

/**
 * Sync customer account profile with CRM.
 *
 * Account data is owned by saas_users.
 * CRM keeps a synchronized copy for display.
 */
export const updateCustomerAccountProfile = (
  accountUserId,
  { name = "", phone = "" } = {}
) => {
  const customers = getCustomers();
  console.log("🔄 Sync Customer Profile:", {
  accountUserId,
  name,
  phone,
  customers,
});

  const customerIndex = customers.findIndex(
    (customer) =>
      String(customer?.accountUserId || "") ===
      String(accountUserId)
  );
console.log("🔎 Customer Index:", customerIndex);
  if (customerIndex === -1) {
    console.warn(
      "Cannot sync customer profile: CRM customer not found",
      accountUserId
    );

    return null;
  }

  const updatedCustomers = [...customers];

  updatedCustomers[customerIndex] = {
    ...updatedCustomers[customerIndex],

    fullName: name,
    name,

    phone: phone || "-",

    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    CRM_STORAGE_KEY,
    JSON.stringify(updatedCustomers)
  );

  console.log(
  "✅ CRM Customer Updated:",
  updatedCustomers[customerIndex]
);
  window.dispatchEvent(
    new Event("crm:customers-updated")
  );

  return updatedCustomers[customerIndex];
};

/**
 * Update customer team assignment.
 *
 * Owner/Admin manage these assignments.
 * Only employee IDs should be stored here.
 */
export const updateCustomerAssignment = (
  customerId,
  {
    primaryEmployeeId = "",
    assignedEmployeeIds = [],
    supportRoleId = "",
  } = {}
) => {
  const customers = getCustomers();

  const customerIndex = customers.findIndex(
    (customer) =>
      String(customer.id) === String(customerId)
  );

  if (customerIndex === -1) {
    console.warn(
      "Cannot update assignment: customer not found",
      customerId
    );

    return null;
  }

  const updatedCustomers = [...customers];

  updatedCustomers[customerIndex] = {
    ...updatedCustomers[customerIndex],

    primaryEmployeeId:
      primaryEmployeeId || "",

    assignedEmployeeIds: Array.isArray(
      assignedEmployeeIds
    )
      ? assignedEmployeeIds
      : [],

    supportRoleId:
      supportRoleId || "",

    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    CRM_STORAGE_KEY,
    JSON.stringify(updatedCustomers)
  );

  window.dispatchEvent(
    new Event("crm:customers-updated")
  );

  return updatedCustomers[customerIndex];
};

export const getRevenueByPlan = (plan) => {
  switch (plan) {
    case "Starter":
      return 19;
    case "Pro":
      return 49;
    case "Enterprise":
      return 199;
    default:
      return 0;
  }
};

export const getRevenueStats = () => {
  const customers = getCustomers();

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (c) => c.status === "active"
  ).length;

  const totalRevenue = customers
    .filter((c) => c.status === "active")
    .reduce(
      (sum, c) => sum + Number(c.revenue || 0),
      0
    );

  const pendingRevenue = customers
    .filter((c) => c.status === "pending")
    .reduce(
      (sum, c) => sum + Number(c.revenue || 0),
      0
    );

  const canceledRevenue = customers
    .filter((c) => c.status === "canceled")
    .reduce(
      (sum, c) => sum + Number(c.revenue || 0),
      0
    );

  return {
    totalCustomers,
    activeCustomers,
    totalRevenue,
    pendingRevenue,
    canceledRevenue,
    customers,
  };
};

export const getSubscriptionPlanStats = () => {
  const customers = getCustomers();

  const starterCount = customers.filter(
    (c) =>
      c.plan === "Starter" &&
      c.status === "active"
  ).length;

  const proCount = customers.filter(
    (c) =>
      c.plan === "Pro" &&
      c.status === "active"
  ).length;

  const enterpriseCount = customers.filter(
    (c) =>
      c.plan === "Enterprise" &&
      c.status === "active"
  ).length;

  return [
    {
      name: "Starter",
      count: starterCount,
      price: 19,
      totalRevenue: starterCount * 19,
    },
    {
      name: "Pro",
      count: proCount,
      price: 49,
      totalRevenue: proCount * 49,
    },
    {
      name: "Enterprise",
      count: enterpriseCount,
      price: 199,
      totalRevenue: enterpriseCount * 199,
    },
  ];
};

export const getRevenueChartData = () => {
  const customers = getCustomers();

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return months.map((month, index) => {
    const monthlyRevenue = customers
      .filter((c) => {
        if (c.status !== "active") return false;

        if (c.createdAt) {
          const customerMonthIndex =
            new Date(c.createdAt).getMonth();

          return customerMonthIndex === index;
        }

        if (c.month) {
          const cMonth = c.month
            .trim()
            .substring(0, 3)
            .toLowerCase();

          return cMonth === month.toLowerCase();
        }

        return false;
      })
      .reduce(
        (sum, c) =>
          sum + Number(c.revenue || 0),
        0
      );

    return {
      chartMonth: month,
      Revenue: monthlyRevenue,
    };
  });
};