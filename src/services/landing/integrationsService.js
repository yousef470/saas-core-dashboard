const STORAGE_KEY = "saas_core_integrations";

const defaultIntegrations = {
  enabled: true,

  badge: {
    en: "Tech Stack",
    ar: "التقنيات المستخدمة",
  },

  title: {
    en: "Built With Modern Technologies",
    ar: "مبني باستخدام تقنيات حديثة",
  },

subtitle: {
  en: "Built with a modern, reliable tech stack designed for fast development and easy customization.",
  ar: "مبني باستخدام مجموعة حديثة وموثوقة من التقنيات لتطوير أسرع وتخصيص أسهل.",
},

  items: [
    {
      id: "react",
      icon: "Atom",

      title: {
        en: "React 19",
        ar: "React 19",
      },

      desc: {
        en: "Modern UI Framework",
        ar: "إطار عمل حديث لواجهات المستخدم",
      },

      badge: {
        en: "Blazing Fast",
        ar: "سريع للغاية",
      },

      enabled: true,
    },

    {
      id: "vite",
      icon: "Zap",

      title: {
        en: "Vite",
        ar: "Vite",
      },

      desc: {
        en: "Next Generation Bundler",
        ar: "أداة بناء من الجيل الجديد",
      },

      badge: {
        en: "Instant Build",
        ar: "بناء فوري",
      },

      enabled: true,
    },

    {
      id: "tailwind",
      icon: "Palette",

      title: {
        en: "Tailwind CSS",
        ar: "Tailwind CSS",
      },

      desc: {
        en: "Utility First Styling",
        ar: "تنسيق يعتمد على الأدوات الجاهزة",
      },

      badge: {
        en: "Fully Customizable",
        ar: "قابل للتخصيص بالكامل",
      },

      enabled: true,
    },

    {
      id: "chartjs",
      icon: "BarChart3",

      title: {
        en: "Chart.js",
        ar: "Chart.js",
      },

      desc: {
        en: "Interactive Charts",
        ar: "رسوم بيانية تفاعلية",
      },

      badge: {
        en: "Analytics Ready",
        ar: "جاهز للتحليلات",
      },

      enabled: true,
    },

    {
      id: "local-storage",
      icon: "Database",

      title: {
        en: "Local Storage",
        ar: "التخزين المحلي",
      },

      desc: {
        en: "Persistent Demo Data",
        ar: "بيانات تجريبية محفوظة",
      },

      badge: {
        en: "Offline Ready",
        ar: "يعمل بدون اتصال",
      },

      enabled: true,
    },

    {
      id: "billing",
      icon: "CreditCard",

      title: {
        en: "Billing Ready",
        ar: "نظام الفوترة",
      },

      desc: {
        en: "Subscription Pages",
        ar: "صفحات الاشتراكات",
      },

      badge: {
        en: "Production UI",
        ar: "واجهة جاهزة للإنتاج",
      },

      enabled: true,
    },
  ],
};

export function getIntegrations() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultIntegrations)
    );

    return defaultIntegrations;
  }

  return JSON.parse(saved);
}

export function saveIntegrations(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}

export function updateIntegrations(data) {
  const current = getIntegrations();

  const updated = {
    ...current,
    ...data,
  };

  saveIntegrations(updated);

  return updated;
}

export function createIntegration(item) {
  const current = getIntegrations();

  const updated = {
    ...current,
    items: [
      ...current.items,
      item,
    ],
  };

  saveIntegrations(updated);

  return updated;
}

export function updateIntegration(id, data) {
  const current = getIntegrations();

  const updated = {
    ...current,
    items: current.items.map((item) =>
      item.id === id
        ? {
            ...item,
            ...data,
          }
        : item
    ),
  };

  saveIntegrations(updated);

  return updated;
}

export function deleteIntegration(id) {
  const current = getIntegrations();

  const updated = {
    ...current,
    items: current.items.filter(
      (item) => item.id !== id
    ),
  };

  saveIntegrations(updated);

  return updated;
}

export function resetIntegrations() {
  saveIntegrations(defaultIntegrations);

  return defaultIntegrations;
}