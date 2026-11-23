const CUSTOMER_ID = "guest-customer";
const CUSTOMER_EMAIL = "customer.guest@saascore.pro";

export const mockCustomerPortalData = {
  customer: {
    id: "CRM-GUEST-001",
    accountUserId: CUSTOMER_ID,

    fullName: "Alex Morgan",
    name: "Alex Morgan",
    email: CUSTOMER_EMAIL,

    phone: "+1 555 123 4567",
    company: "Morgan Digital Solutions",
    country: "United States",
    city: "New York",
    zip: "10001",

    plan: "Extended License",
    planId: "extended",

    revenue: 447,
    status: "active",

    invoiceId: "INV-2026-011",
    orderId: "ORD-2026-011",
    transactionId: "TXN-2026-011",

    paymentMethod: "card",
    subscriptionStatus: "paid",
    nextBillingDate: "2026-12-01",

    notes: "Demo customer account.",
    avatar: "https://i.pravatar.cc/150?u=customer.guest@saascore.pro",

    primaryEmployeeId: "",
    assignedEmployeeIds: [],
    supportRoleId: "",

    createdAt: "2026-09-01T10:00:00.000Z",
    updatedAt: "2026-11-11T10:00:00.000Z",
  },

  subscription: {
    planId: "extended",
    planName: "Extended License",
    status: "Active",
    price: 149,
    priceFormatted: "$149",
    renewalDate: "2026-12-01",

    features: [
      "Everything in Personal",
      "Unlimited Commercial Projects",
      "Commercial Usage",
      "Priority Support",
      "Source Code Included",
      "Future Updates",
      "Premium Assets",
    ],
  },

  orders: [
    {
      id: "ORD-2026-011",
      orderId: "ORD-2026-011",

      customerId: CUSTOMER_ID,
      customerEmail: CUSTOMER_EMAIL,

      planId: "extended",
      plan: "Extended License",
      productName: "SaaS Core Pro - Extended License",

      invoiceId: "INV-2026-011",
      transactionId: "TXN-2026-011",

      subtotal: 149,
      discount: 0,
      total: 149,

      date: "2026-11-01",
      createdAt: "2026-11-01T10:00:00.000Z",
      paidAt: "2026-11-01T10:05:00.000Z",

      status: "Completed",
      subscriptionStatus: "paid",
      paymentMethod: "card",
    },

    {
      id: "ORD-2026-010",
      orderId: "ORD-2026-010",

      customerId: CUSTOMER_ID,
      customerEmail: CUSTOMER_EMAIL,

      planId: "extended",
      plan: "Extended License",
      productName: "SaaS Core Pro - Extended License",

      invoiceId: "INV-2026-010",
      transactionId: "TXN-2026-010",

      subtotal: 149,
      discount: 0,
      total: 149,

      date: "2026-10-01",
      createdAt: "2026-10-01T10:00:00.000Z",
      paidAt: "2026-10-01T10:05:00.000Z",

      status: "Completed",
      subscriptionStatus: "paid",
      paymentMethod: "card",
    },

    {
      id: "ORD-2026-009",
      orderId: "ORD-2026-009",

      customerId: CUSTOMER_ID,
      customerEmail: CUSTOMER_EMAIL,

      planId: "extended",
      plan: "Extended License",
      productName: "SaaS Core Pro - Extended License",

      invoiceId: "INV-2026-009",
      transactionId: "TXN-2026-009",

      subtotal: 149,
      discount: 0,
      total: 149,

      date: "2026-09-01",
      createdAt: "2026-09-01T10:00:00.000Z",
      paidAt: "2026-09-01T10:05:00.000Z",

      status: "Completed",
      subscriptionStatus: "paid",
      paymentMethod: "card",
    },
  ],

  invoices: [
    {
      id: "INV-2026-011",
      orderId: "ORD-2026-011",
      date: "2026-11-01",
      amount: "$149.00",
      total: 149,
      status: "Paid",
      planId: "extended",
      plan: "Extended License",
      paymentMethod: "card",
    },

    {
      id: "INV-2026-010",
      orderId: "ORD-2026-010",
      date: "2026-10-01",
      amount: "$149.00",
      total: 149,
      status: "Paid",
      planId: "extended",
      plan: "Extended License",
      paymentMethod: "card",
    },

    {
      id: "INV-2026-009",
      orderId: "ORD-2026-009",
      date: "2026-09-01",
      amount: "$149.00",
      total: 149,
      status: "Paid",
      planId: "extended",
      plan: "Extended License",
      paymentMethod: "card",
    },
  ],

  products: [
    {
      id: "PROD-GUEST-001",
      customerId: CUSTOMER_ID,
      customerName: "Alex Morgan",
      customerEmail: CUSTOMER_EMAIL,

      name: "UI Kit Addon Pack",
      category: "Design Assets",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&auto=format&fit=crop",
      price: 29,
      stock: 45,
      status: "Active",
      updated: "2026-11-05",
    },

    {
      id: "PROD-GUEST-002",
      customerId: CUSTOMER_ID,
      customerName: "Alex Morgan",
      customerEmail: CUSTOMER_EMAIL,

      name: "Dashboard Starter Kit",
      category: "Templates",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop",
      price: 19,
      stock: 28,
      status: "Active",
      updated: "2026-11-03",
    },

    {
      id: "PROD-GUEST-003",
      customerId: CUSTOMER_ID,
      customerName: "Alex Morgan",
      customerEmail: CUSTOMER_EMAIL,

      name: "Premium Icon Collection",
      category: "Design Assets",
      image: "https://images.unsplash.com/photo-1634942536790-2534dbf1a2a0?w=400&auto=format&fit=crop",
      price: 15,
      stock: 0,
      status: "Inactive",
      updated: "2026-10-25",
    },
  ],

  productSales: [
    {
      id: "SALE-GUEST-001",
      customerId: CUSTOMER_ID,

      productName: "UI Kit Addon Pack",
      quantity: 2,
      unitPrice: 29,
      total: 58,

      soldAt: "2026-11-08T12:00:00.000Z",
      paymentMethod: "card",
      status: "Completed",

      notes: "Purchased two UI Kit licenses.",
    },

    {
      id: "SALE-GUEST-002",
      customerId: CUSTOMER_ID,

      productName: "Dashboard Starter Kit",
      quantity: 1,
      unitPrice: 19,
      total: 19,

      soldAt: "2026-10-20T14:30:00.000Z",
      paymentMethod: "card",
      status: "Completed",

      notes: "Single product purchase.",
    },

    {
      id: "SALE-GUEST-003",
      customerId: CUSTOMER_ID,

      productName: "Premium Icon Collection",
      quantity: 1,
      unitPrice: 15,
      total: 15,

      soldAt: "2026-10-10T09:15:00.000Z",
      paymentMethod: "card",
      status: "Completed",

      notes: "Premium icon collection purchase.",
    },
  ],

  services: [
    {
      id: "SRV-GUEST-001",
      customerId: CUSTOMER_ID,

      name: "React UI Development",
      description:
        "Building responsive and interactive user interfaces using React and Tailwind CSS.",

      status: "active",
      price: 1200,

      startDate: "2026-10-01",
      endDate: "2026-12-15",

      notes:
        "First development milestone completed. Dashboard implementation is in progress.",
    },

    {
      id: "SRV-GUEST-002",
      customerId: CUSTOMER_ID,

      name: "Software Architecture Consulting",
      description:
        "Code review, architecture improvements, and application performance optimization.",

      status: "active",
      price: 800,

      startDate: "2026-10-10",
      endDate: "2026-12-20",

      notes:
        "Weekly consultation sessions and ongoing technical support.",
    },
  ],

  projects: [
    {
      id: "PRJ-GUEST-001",
      customerId: CUSTOMER_ID,

      name: "Business Management Platform",
      description:
        "A complete business management platform for customers, subscriptions, sales, and analytics.",

      status: "active",
      progress: 85,

      startDate: "2026-09-01",
      endDate: "2026-12-30",

      notes:
        "Development is progressing. Advanced analytics and reporting are the remaining milestones.",
    },

    {
      id: "PRJ-GUEST-002",
      customerId: CUSTOMER_ID,

      name: "Digital Store Management System",
      description:
        "A digital commerce platform for managing products, orders, and digital purchases.",

      status: "completed",
      progress: 100,

      startDate: "2026-06-01",
      endDate: "2026-09-15",

      notes:
        "Project successfully completed and delivered.",
    },
  ],

  notifications: [
    {
      id: "notif-guest-001",
      audience: "customer",

      title: "Welcome to Your Customer Portal",
      message:
        "Your demo account is ready. Explore your subscription, orders, products, and services.",

      read: false,
      createdAt: "2026-11-11T09:00:00.000Z",
    },

    {
      id: "notif-guest-002",
      audience: "customer",

      title: "Subscription Renewed",
      message:
        "Your Extended License subscription payment of $149 was completed successfully.",

      read: false,
      createdAt: "2026-11-01T10:05:00.000Z",
    },

    {
      id: "notif-guest-003",
      audience: "customer",

      title: "New Product Purchase",
      message:
        "Your purchase of UI Kit Addon Pack has been completed successfully.",

      read: true,
      createdAt: "2026-11-08T12:05:00.000Z",
    },

    {
      id: "notif-guest-004",
      audience: "customer",

      title: "Project Progress Updated",
      message:
        "Business Management Platform has reached 85% completion.",

      read: true,
      createdAt: "2026-11-05T15:00:00.000Z",
    },
  ],
};