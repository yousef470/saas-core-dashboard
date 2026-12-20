const STORAGE_KEY = "saas_core_features";
const SECTION_SETTINGS_KEY = "saas_core_features_section";

const defaultFeatures = [
  {
    id: 1,

    title: {
      en: "Modern Dashboard",
      ar: "لوحة تحكم حديثة",
    },

    description: {
      en: "Beautiful dashboard with real-time business insights.",
      ar: "لوحة تحكم جميلة توفر رؤى فورية للأعمال.",
    },

    category: "Core",
    enabled: true,
    image: "",
    icon: "LayoutDashboard",

    bullets: {
      en: [
        "Interactive Widgets",
        "Revenue Overview",
        "Modern UI",
      ],
      ar: [
        "عناصر تفاعلية",
        "نظرة عامة على الإيرادات",
        "واجهة عصرية",
      ],
    },
  },

  {
    id: 2,

    title: {
      en: "Advanced Analytics",
      ar: "التحليلات المتقدمة",
    },

    description: {
      en: "Track your business performance with interactive charts.",
      ar: "تتبع أداء أعمالك باستخدام الرسوم البيانية التفاعلية.",
    },

    category: "Analytics",
    enabled: true,
    image: "",
    icon: "BarChart3",

    bullets: {
      en: [
        "Sales Reports",
        "Traffic Analytics",
        "Performance Metrics",
      ],
      ar: [
        "تقارير المبيعات",
        "تحليلات الزيارات",
        "مؤشرات الأداء",
      ],
    },
  },

  {
    id: 3,

    title: {
      en: "User Management",
      ar: "إدارة المستخدمين",
    },

    description: {
      en: "Manage users, permissions and account status easily.",
      ar: "إدارة المستخدمين والصلاحيات وحالة الحساب بسهولة.",
    },

    category: "Core",
    enabled: true,
    image: "",
    icon: "Users",

    bullets: {
      en: [
        "CRUD Users",
        "Role System",
        "Search & Filters",
      ],
      ar: [
        "إضافة وتعديل وحذف المستخدمين",
        "نظام الأدوار",
        "البحث والتصفية",
      ],
    },
  },

  {
    id: 4,

    title: {
      en: "Billing System",
      ar: "نظام الفوترة",
    },

    description: {
      en: "Subscriptions, invoices and payment tracking.",
      ar: "إدارة الاشتراكات والفواتير ومتابعة المدفوعات.",
    },

    category: "Business",
    enabled: true,
    image: "",
    icon: "CreditCard",

    bullets: {
      en: [
        "Invoices",
        "Subscriptions",
        "Revenue Tracking",
      ],
      ar: [
        "الفواتير",
        "الاشتراكات",
        "متابعة الإيرادات",
      ],
    },
  },

  {
    id: 5,

    title: {
      en: "Products Manager",
      ar: "إدارة المنتجات",
    },

    description: {
      en: "Manage products with a clean and organized interface.",
      ar: "إدارة المنتجات من خلال واجهة منظمة وسهلة الاستخدام.",
    },

    category: "Business",
    enabled: true,
    image: "",
    icon: "Package",

    bullets: {
      en: [
        "Inventory",
        "Categories",
        "Product Cards",
      ],
      ar: [
        "المخزون",
        "التصنيفات",
        "بطاقات المنتجات",
      ],
    },
  },

  {
    id: 6,

    title: {
      en: "Orders",
      ar: "الطلبات",
    },

    description: {
      en: "Track customer orders and monitor fulfillment.",
      ar: "تتبع طلبات العملاء ومراقبة عمليات التنفيذ.",
    },

    category: "Business",
    enabled: true,
    image: "",
    icon: "ShoppingCart",

    bullets: {
      en: [
        "Order History",
        "Order Status",
        "Fast Search",
      ],
      ar: [
        "سجل الطلبات",
        "حالة الطلب",
        "بحث سريع",
      ],
    },
  },
];

const defaultSectionSettings = {
  badge: {
    en: "Why SaaS Core Pro?",
    ar: "لماذا اخترتنا؟",
  },

  title: {
    en: "Everything Included",
    ar: "كل ما تحتاجه للبدء",
  },

  subtitle: {
    en: "Launch your next SaaS project with a production-ready dashboard template packed with everything modern businesses need.",
    ar: "إطلاق مشروعك القادم مع لوحة تحكم متكاملة ومجهزة بكل ما تحتاجه الشركات الحديثة.",
  },
};

export function getFeatures() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultFeatures)
    );

    return defaultFeatures;
  }

  return JSON.parse(saved);
}

export function saveFeatures(features) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(features)
  );
}

export function getFeatureSectionSettings() {
  const saved = localStorage.getItem(SECTION_SETTINGS_KEY);

  if (!saved) {
    return defaultSectionSettings;
  }

  const parsed = JSON.parse(saved);

  return {
    badge: {
      ...defaultSectionSettings.badge,
      ...parsed.badge,
    },

    title: {
      ...defaultSectionSettings.title,
      ...parsed.title,
    },

    subtitle: {
      ...defaultSectionSettings.subtitle,
      ...parsed.subtitle,
    },
  };
}

export function saveFeatureSectionSettings(settings) {
  const currentSettings = getFeatureSectionSettings();

  const updatedSettings = {
    badge: {
      ...currentSettings.badge,
      ...settings.badge,
    },

    title: {
      ...currentSettings.title,
      ...settings.title,
    },

    subtitle: {
      ...currentSettings.subtitle,
      ...settings.subtitle,
    },
  };

  localStorage.setItem(
    SECTION_SETTINGS_KEY,
    JSON.stringify(updatedSettings)
  );

  return updatedSettings;
}

export function addFeature(feature) {
  const features = getFeatures();

  const newFeature = {
    id: Date.now(),

    title: {
      en: "",
      ar: "",
    },

    description: {
      en: "",
      ar: "",
    },

    category: "Core",
    enabled: true,
    image: "",
    icon: "LayoutDashboard",

    bullets: {
      en: [],
      ar: [],
    },

    ...feature,
  };

  features.push(newFeature);

  saveFeatures(features);

  return newFeature;
}

export function updateFeature(id, data) {
  const features = getFeatures().map((item) =>
    item.id === id
      ? {
          ...item,
          ...data,
        }
      : item
  );

  saveFeatures(features);

  return features;
}

export function deleteFeature(id) {
  const features = getFeatures().filter(
    (item) => item.id !== id
  );

  saveFeatures(features);

  return features;
}

export function toggleFeature(id) {
  const features = getFeatures().map((item) =>
    item.id === id
      ? {
          ...item,
          enabled: !item.enabled,
        }
      : item
  );

  saveFeatures(features);

  return features;
}