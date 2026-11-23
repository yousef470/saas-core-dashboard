const STORAGE_KEY = "saas_core_hero";

const defaultHero = {
  badge: {
    en: "🚀 Production Ready Dashboard",
    ar: "🚀 لوحة تحكم جاهزة للإنتاج",
  },

  title: {
    en: "Build Modern SaaS",
    ar: "ابنِ مشروع SaaS حديث",
  },

  titleHighlight: {
    en: "Faster Than Ever",
    ar: "أسرع من أي وقت مضى",
  },

  description: {
    en: "Launch your next SaaS project with a production-ready dashboard template packed with everything modern businesses need.",
    ar: "أطلق مشروع SaaS القادم باستخدام قالب لوحة تحكم جاهز للإنتاج ومليء بكل ما تحتاجه الشركات الحديثة.",
  },

  heroImage: "",

  browserTitle: {
    en: "SaaS Core Pro",
    ar: "SaaS Core Pro",
  },

  primaryButton: {
    text: {
      en: "Buy Now",
      ar: "اشترِ الآن",
    },
    link: "/pricing",
  },

  secondaryButton: {
    text: {
      en: "Live Demo",
      ar: "عرض مباشر",
    },
    link: "https://uneven-temper.surge.sh/",
  },

  techStack: [
    "React 19",
    "Tailwind CSS",
    "Framer Motion",
  ],

  stats: [
    {
      id: "users",
      title: {
        en: "Users",
        ar: "المستخدمون",
      },
      value: 15000,
      color: "emerald",
      enabled: true,
    },
    {
      id: "revenue",
      title: {
        en: "Revenue",
        ar: "الإيرادات",
      },
      value: 125000,
      color: "green",
      enabled: true,
    },
    {
      id: "products",
      title: {
        en: "Products",
        ar: "المنتجات",
      },
      value: 240,
      color: "cyan",
      enabled: true,
    },
    {
      id: "orders",
      title: {
        en: "Orders",
        ar: "الطلبات",
      },
      value: 980,
      color: "orange",
      enabled: true,
    },
  ],
};

export function getHero() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultHero));
    return defaultHero;
  }

  return JSON.parse(saved);
}

export function saveHero(hero) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(hero));
}

export function updateHero(data) {
  const hero = {
    ...getHero(),
    ...data,
  };

  saveHero(hero);

  return hero;
}

export function resetHero() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(defaultHero)
  );

  return defaultHero;
}