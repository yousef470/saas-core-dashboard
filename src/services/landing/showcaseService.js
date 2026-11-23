const STORAGE_KEY = "saas_core_showcase";

import DashboardImg from "../../assets/landing/features/dashboard.png";
import AnalyticsImg from "../../assets/landing/features/analytics.png";
import CRMImg from "../../assets/landing/features/crm.png";
import UsersImg from "../../assets/landing/features/users.png";
import BillingImg from "../../assets/landing/features/billing.png";
import ProductsImg from "../../assets/landing/features/products.png";
import OrdersImg from "../../assets/landing/features/orders.png";

const defaultPages = [
  {
    id: "dashboard",
    slug: "dashboard",
    title: "Dashboard",
    image: DashboardImg,
    description:
      "Monitor your entire SaaS business from one powerful dashboard.",
    bullets: [
      "Revenue Overview",
      "Active Users",
      "KPI Cards",
      "Real-Time Data",
    ],
    enabled: true,
  },
  {
    id: "analytics",
    slug: "analytics",
    title: "Analytics",
    image: AnalyticsImg,
    description:
      "Understand your business using beautiful interactive reports.",
    bullets: [
      "Sales Reports",
      "Traffic Analytics",
      "Performance Metrics",
      "Export Reports",
    ],
    enabled: true,
  },
  {
    id: "crm",
    slug: "crm",
    title: "CRM",
    image: CRMImg,
    description: "Manage customers and leads without complexity.",
    bullets: [
      "Customers",
      "Lead Pipeline",
      "Activity History",
      "Customer Profiles",
    ],
    enabled: true,
  },
  {
    id: "users",
    slug: "users",
    title: "Users",
    image: UsersImg,
    description: "Manage your team.",
    bullets: [
      "Role Management",
      "Permissions",
      "Status Control",
      "Search Users",
    ],
    enabled: true,
  },
  {
    id: "billing",
    slug: "billing",
    title: "Billing",
    image: BillingImg,
    description: "Subscriptions & invoices.",
    bullets: [
      "Subscriptions",
      "Invoices",
      "Revenue Tracking",
      "Payment History",
    ],
    enabled: true,
  },
  {
    id: "products",
    slug: "products",
    title: "Products",
    image: ProductsImg,
    description: "Manage products.",
    bullets: [
      "Inventory",
      "Categories",
      "Product Variants",
      "Stock Management",
    ],
    enabled: true,
  },
  {
    id: "orders",
    slug: "orders",
    title: "Orders",
    image: OrdersImg,
    description: "Track customer orders.",
    bullets: ["Order Status", "Shipping", "Payment Tracking", "Order History"],
    enabled: true,
  },
];

export function getShowcase() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPages));

    return defaultPages;
  }

  return JSON.parse(saved);
}

export function saveShowcase(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateShowcase(data) {
  saveShowcase(data);

  return data;
}

export function resetShowcase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPages));

  return defaultPages;
}

export function deleteShowcasePage(id) {
  const pages = getShowcase().filter((page) => page.id !== id);

  saveShowcase(pages);

  return pages;
}

export function reorderShowcase(items) {
  saveShowcase(items);

  return items;
}

export function createShowcasePage(page) {
  const pages = [...getShowcase(), page];

  saveShowcase(pages);

  return pages;
}

export function updateShowcasePage(id, data) {
  const pages = getShowcase().map((page) =>
    page.id === id
      ? {
          ...page,
          ...data,
        }
      : page,
  );

  saveShowcase(pages);

  return pages;
}
