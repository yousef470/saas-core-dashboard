// =========================================================
// MOCK ADMIN DASHBOARD DATA
// =========================================================
//
// This file contains demo data for the Guest Admin account.
// It must never be saved directly into real user LocalStorage.
//
// The data is intended to power:
// - Admin Dashboard
// - CRM Customers
// - Orders
// - Team Members
// - Billing & Withdrawals
//
// =========================================================


// =========================================================
// MOCK CUSTOMERS
// =========================================================

export const mockAdminCustomers = [
  {
    id: "demo-customer-001",
    accountUserId: null,
    fullName: "Sarah Johnson",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 415 555 0121",
    company: "Bright Solutions",
    country: "United States",
    city: "San Francisco",
    zip: "94105",
    plan: "Extended License",
    planId: "extended-license",
    revenue: 149,
    status: "active",
    invoiceId: "INV-DEMO-001",
    orderId: "ORD-DEMO-001",
    transactionId: "TXN-DEMO-001",
    paymentMethod: "Credit Card",
    subscriptionStatus: "paid",
    nextBillingDate: "2026-12-10",
    notes: "Long-term customer.",
    avatar: "",
    primaryEmployeeId: "demo-employee-001",
    assignedEmployeeIds: ["demo-employee-001"],
    supportRoleId: null,
    createdAt: "2026-09-10T10:30:00.000Z",
    updatedAt: "2026-11-01T10:30:00.000Z",
  },
  {
    id: "demo-customer-002",
    accountUserId: null,
    fullName: "Michael Anderson",
    name: "Michael Anderson",
    email: "michael.anderson@example.com",
    phone: "+44 20 7946 0123",
    company: "Nova Technologies",
    country: "United Kingdom",
    city: "London",
    zip: "EC1A 1BB",
    plan: "Personal License",
    planId: "personal-license",
    revenue: 29,
    status: "active",
    invoiceId: "INV-DEMO-002",
    orderId: "ORD-DEMO-002",
    transactionId: "TXN-DEMO-002",
    paymentMethod: "PayPal",
    subscriptionStatus: "paid",
    nextBillingDate: "2026-12-15",
    notes: "Recently upgraded account.",
    avatar: "",
    primaryEmployeeId: "demo-employee-002",
    assignedEmployeeIds: ["demo-employee-002"],
    supportRoleId: null,
    createdAt: "2026-09-22T12:00:00.000Z",
    updatedAt: "2026-11-03T12:00:00.000Z",
  },
  {
    id: "demo-customer-003",
    accountUserId: null,
    fullName: "Emily Davis",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1 212 555 0184",
    company: "Creative Studio",
    country: "United States",
    city: "New York",
    zip: "10001",
    plan: "Extended License",
    planId: "extended-license",
    revenue: 149,
    status: "active",
    invoiceId: "INV-DEMO-003",
    orderId: "ORD-DEMO-003",
    transactionId: "TXN-DEMO-003",
    paymentMethod: "Credit Card",
    subscriptionStatus: "paid",
    nextBillingDate: "2026-12-20",
    notes: "Active customer.",
    avatar: "",
    primaryEmployeeId: "demo-employee-001",
    assignedEmployeeIds: ["demo-employee-001"],
    supportRoleId: null,
    createdAt: "2026-10-05T09:15:00.000Z",
    updatedAt: "2026-11-05T09:15:00.000Z",
  },
  {
    id: "demo-customer-004",
    accountUserId: null,
    fullName: "Daniel Wilson",
    name: "Daniel Wilson",
    email: "daniel.wilson@example.com",
    phone: "+61 2 5550 0192",
    company: "Pixel Works",
    country: "Australia",
    city: "Sydney",
    zip: "2000",
    plan: "Personal License",
    planId: "personal-license",
    revenue: 29,
    status: "pending",
    invoiceId: "INV-DEMO-004",
    orderId: "ORD-DEMO-004",
    transactionId: "TXN-DEMO-004",
    paymentMethod: "Credit Card",
    subscriptionStatus: "pending",
    nextBillingDate: null,
    notes: "Awaiting payment confirmation.",
    avatar: "",
    primaryEmployeeId: "demo-employee-003",
    assignedEmployeeIds: ["demo-employee-003"],
    supportRoleId: null,
    createdAt: "2026-11-02T14:00:00.000Z",
    updatedAt: "2026-11-02T14:00:00.000Z",
  },
  {
    id: "demo-customer-005",
    accountUserId: null,
    fullName: "Olivia Martinez",
    name: "Olivia Martinez",
    email: "olivia.martinez@example.com",
    phone: "+34 91 555 0145",
    company: "Digital Horizon",
    country: "Spain",
    city: "Madrid",
    zip: "28001",
    plan: "Extended License",
    planId: "extended-license",
    revenue: 149,
    status: "active",
    invoiceId: "INV-DEMO-005",
    orderId: "ORD-DEMO-005",
    transactionId: "TXN-DEMO-005",
    paymentMethod: "PayPal",
    subscriptionStatus: "paid",
    nextBillingDate: "2026-12-25",
    notes: "Regular customer.",
    avatar: "",
    primaryEmployeeId: "demo-employee-002",
    assignedEmployeeIds: ["demo-employee-002"],
    supportRoleId: null,
    createdAt: "2026-11-08T11:45:00.000Z",
    updatedAt: "2026-11-08T11:45:00.000Z",
  },
];


// =========================================================
// MOCK ORDERS
// =========================================================

export const mockAdminOrders = [
  {
    id: "demo-order-001",
    orderId: "ORD-DEMO-001",
    customerId: "demo-customer-001",
    customer: {
      id: "demo-customer-001",
      name: "Sarah Johnson",
      fullName: "Sarah Johnson",
      email: "sarah.johnson@example.com",
      accountUserId: null,
    },
    customerName: "Sarah Johnson",
    customerEmail: "sarah.johnson@example.com",
    product: "Extended License",
    productName: "Extended License",
    plan: "Extended License",
    amount: 149,
    total: 149,
    currency: "USD",
    status: "Completed",
    paymentStatus: "paid",
    subscriptionStatus: "paid",
    paymentMethod: "Credit Card",
    transactionId: "TXN-DEMO-001",
    invoiceId: "INV-DEMO-001",
    createdAt: "2026-09-10T10:30:00.000Z",
    updatedAt: "2026-09-10T10:30:00.000Z",
  },
  {
    id: "demo-order-002",
    orderId: "ORD-DEMO-002",
    customerId: "demo-customer-002",
    customer: {
      id: "demo-customer-002",
      name: "Michael Anderson",
      fullName: "Michael Anderson",
      email: "michael.anderson@example.com",
      accountUserId: null,
    },
    customerName: "Michael Anderson",
    customerEmail: "michael.anderson@example.com",
    product: "Personal License",
    productName: "Personal License",
    plan: "Personal License",
    amount: 29,
    total: 29,
    currency: "USD",
    status: "Completed",
    paymentStatus: "paid",
    subscriptionStatus: "paid",
    paymentMethod: "PayPal",
    transactionId: "TXN-DEMO-002",
    invoiceId: "INV-DEMO-002",
    createdAt: "2026-09-22T12:00:00.000Z",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    id: "demo-order-003",
    orderId: "ORD-DEMO-003",
    customerId: "demo-customer-003",
    customer: {
      id: "demo-customer-003",
      name: "Emily Davis",
      fullName: "Emily Davis",
      email: "emily.davis@example.com",
      accountUserId: null,
    },
    customerName: "Emily Davis",
    customerEmail: "emily.davis@example.com",
    product: "Extended License",
    productName: "Extended License",
    plan: "Extended License",
    amount: 149,
    total: 149,
    currency: "USD",
    status: "Completed",
    paymentStatus: "paid",
    subscriptionStatus: "paid",
    paymentMethod: "Credit Card",
    transactionId: "TXN-DEMO-003",
    invoiceId: "INV-DEMO-003",
    createdAt: "2026-10-05T09:15:00.000Z",
    updatedAt: "2026-10-05T09:15:00.000Z",
  },
  {
    id: "demo-order-004",
    orderId: "ORD-DEMO-004",
    customerId: "demo-customer-004",
    customer: {
      id: "demo-customer-004",
      name: "Daniel Wilson",
      fullName: "Daniel Wilson",
      email: "daniel.wilson@example.com",
      accountUserId: null,
    },
    customerName: "Daniel Wilson",
    customerEmail: "daniel.wilson@example.com",
    product: "Personal License",
    productName: "Personal License",
    plan: "Personal License",
    amount: 29,
    total: 29,
    currency: "USD",
    status: "Pending",
    paymentStatus: "pending",
    subscriptionStatus: "pending",
    paymentMethod: "Credit Card",
    transactionId: "TXN-DEMO-004",
    invoiceId: "INV-DEMO-004",
    createdAt: "2026-11-02T14:00:00.000Z",
    updatedAt: "2026-11-02T14:00:00.000Z",
  },
  {
    id: "demo-order-005",
    orderId: "ORD-DEMO-005",
    customerId: "demo-customer-005",
    customer: {
      id: "demo-customer-005",
      name: "Olivia Martinez",
      fullName: "Olivia Martinez",
      email: "olivia.martinez@example.com",
      accountUserId: null,
    },
    customerName: "Olivia Martinez",
    customerEmail: "olivia.martinez@example.com",
    product: "Extended License",
    productName: "Extended License",
    plan: "Extended License",
    amount: 149,
    total: 149,
    currency: "USD",
    status: "Completed",
    paymentStatus: "paid",
    subscriptionStatus: "paid",
    paymentMethod: "PayPal",
    transactionId: "TXN-DEMO-005",
    invoiceId: "INV-DEMO-005",
    createdAt: "2026-11-08T11:45:00.000Z",
    updatedAt: "2026-11-08T11:45:00.000Z",
  },
];


// =========================================================
// MOCK EMPLOYEES
// =========================================================

export const mockAdminEmployees = [
  {
    id: "demo-employee-001",
    name: "James Cooper",
    fullName: "James Cooper",
    email: "james.cooper@example.com",
    role: "employee",
    accountType: "employee",
    jobTitle: "Project Manager",
    department: "Management",
    status: "Active",
    salary: 1800,
    avatar: "",
    avatarType: "initials",
    permissions: {},
    createdAt: "2026-08-01T09:00:00.000Z",
  },
  {
    id: "demo-employee-002",
    name: "Sophia Taylor",
    fullName: "Sophia Taylor",
    email: "sophia.taylor@example.com",
    role: "employee",
    accountType: "employee",
    jobTitle: "Customer Support",
    department: "Support",
    status: "Active",
    salary: 1200,
    avatar: "",
    avatarType: "initials",
    permissions: {},
    createdAt: "2026-08-15T09:00:00.000Z",
  },
  {
    id: "demo-employee-003",
    name: "William Brown",
    fullName: "William Brown",
    email: "william.brown@example.com",
    role: "employee",
    accountType: "employee",
    jobTitle: "Sales Specialist",
    department: "Sales",
    status: "Active",
    salary: 1400,
    avatar: "",
    avatarType: "initials",
    permissions: {},
    createdAt: "2026-09-01T09:00:00.000Z",
  },
];


// =========================================================
// MOCK WITHDRAWALS
// =========================================================

export const mockAdminWithdrawals = [
  {
    id: "demo-withdrawal-001",
    amount: 500,
    status: "Completed",
    method: "Bank Transfer",
    description: "Monthly withdrawal",
    createdAt: "2026-09-25T10:00:00.000Z",
  },
  {
    id: "demo-withdrawal-002",
    amount: 300,
    status: "Completed",
    method: "PayPal",
    description: "Business withdrawal",
    createdAt: "2026-10-20T12:00:00.000Z",
  },
  {
    id: "demo-withdrawal-003",
    amount: 200,
    status: "Pending",
    method: "Bank Transfer",
    description: "Pending withdrawal",
    createdAt: "2026-11-10T14:00:00.000Z",
  },
];


// =========================================================
// MOCK PRICING
// =========================================================

export const mockAdminPricing = [
  {
    id: "personal-license",
    name: "Personal License",
    price: 29,
    currency: "USD",
    interval: "one-time",
    description: "For individual projects.",
    features: [
      "Personal use",
      "Full source code",
      "Basic support",
    ],
    active: true,
  },
  {
    id: "extended-license",
    name: "Extended License",
    price: 149,
    currency: "USD",
    interval: "one-time",
    description: "For commercial projects.",
    features: [
      "Commercial use",
      "Full source code",
      "Extended support",
    ],
    active: true,
  },
];


// =========================================================
// MOCK BUSINESS GOALS
// =========================================================

export const mockAdminBusinessGoals = {
  customers: 100,
  subscriptions: 10000,
  orders: 200,
  sales: 10000,
};


// =========================================================
// MOCK MERCHANT CARD
// =========================================================

export const mockAdminMerchantCard = {
  cardHolder: "Guest Administrator",
  cardNumber: "4242 4242 4242 4242",
  expiry: "12/28",
  brand: "Visa",
};
// =========================================================
// MOCK PRODUCTS
// =========================================================

export const mockAdminProducts = [
  {
    id: "demo-product-001",
    image: "https://picsum.photos/seed/product1/300/300",
    name: "Premium Dashboard UI Kit",
    category: "UI Components",
    price: "$149",
    stock: 24,
    status: "Active",
    updated: "11/10/2026",
    customerId: "demo-customer-001",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.johnson@example.com",
  },
  {
    id: "demo-product-002",
    image: "https://picsum.photos/seed/product2/300/300",
    name: "React Admin Template",
    category: "Templates",
    price: "$99",
    stock: 18,
    status: "Active",
    updated: "11/09/2026",
    customerId: "demo-customer-002",
    customerName: "Michael Anderson",
    customerEmail: "michael.anderson@example.com",
  },
  {
    id: "demo-product-003",
    image: "https://picsum.photos/seed/product3/300/300",
    name: "Icon Collection Pro",
    category: "Design Assets",
    price: "$39",
    stock: 0,
    status: "Out of Stock",
    updated: "11/08/2026",
  },
  {
    id: "demo-product-004",
    image: "https://picsum.photos/seed/product4/300/300",
    name: "SaaS Landing Page Kit",
    category: "Templates",
    price: "$79",
    stock: 35,
    status: "Active",
    updated: "11/07/2026",
    customerId: "demo-customer-003",
    customerName: "Emily Davis",
    customerEmail: "emily.davis@example.com",
  },
  {
    id: "demo-product-005",
    image: "https://picsum.photos/seed/product5/300/300",
    name: "Business Analytics Pack",
    category: "Software",
    price: "$199",
    stock: 12,
    status: "Active",
    updated: "11/05/2026",
  },
  {
    id: "demo-product-006",
    image: "https://picsum.photos/seed/product6/300/300",
    name: "UI Design Starter Bundle",
    category: "Design Assets",
    price: "$59",
    stock: 0,
    status: "Out of Stock",
    updated: "11/03/2026",
  },
];

// =========================================================
// COMPLETE MOCK ADMIN DATASET
// =========================================================

export const mockAdminDashboardData = {
  customers: mockAdminCustomers,
  orders: mockAdminOrders,
  users: mockAdminEmployees,
  withdrawals: mockAdminWithdrawals,
  pricing: mockAdminPricing,
  businessGoals: mockAdminBusinessGoals,
  merchantCard: mockAdminMerchantCard,
  products: mockAdminProducts,
};

export default mockAdminDashboardData;