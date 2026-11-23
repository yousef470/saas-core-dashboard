const STORAGE_KEY = "saas_pricing";

const defaultPricing = [
  {
    id: "personal",

    name: {
      en: "Personal License",
      ar: "الترخيص الشخصي",
    },

    description: {
      en: "Perfect for personal projects and individual use.",
      ar: "مناسب للمشاريع الشخصية والاستخدام الفردي.",
    },

    price: 29,

    popular: false,
     premium: false,

    features: [
      {
        en: "Lifetime Updates",
        ar: "تحديثات مدى الحياة",
      },
      {
        en: "React 19",
        ar: "React 19",
      },
      {
        en: "Tailwind CSS",
        ar: "Tailwind CSS",
      },
      {
        en: "Dashboard Pages",
        ar: "صفحات لوحة التحكم",
      },
      {
        en: "Landing Page",
        ar: "صفحة الهبوط",
      },
      {
        en: "Documentation",
        ar: "التوثيق",
      },
      {
        en: "Email Support",
        ar: "دعم عبر البريد الإلكتروني",
      },
    ],
  },

  {
    id: "extended",

    name: {
      en: "Extended License",
      ar: "الترخيص الموسع",
    },

    description: {
      en: "For commercial projects and unlimited usage.",
      ar: "للمشاريع التجارية والاستخدام غير المحدود.",
    },

    price: 149,

    popular: true,

     premium: false,

    features: [
      {
        en: "Everything in Personal",
        ar: "كل ما هو موجود في الترخيص الشخصي",
      },
      {
        en: "Unlimited Commercial Projects",
        ar: "مشاريع تجارية غير محدودة",
      },
      {
        en: "Commercial Usage",
        ar: "الاستخدام التجاري",
      },
      {
        en: "Priority Support",
        ar: "دعم ذو أولوية",
      },
      {
        en: "Source Code Included",
        ar: "الكود المصدري متضمن",
      },
      {
        en: "Future Updates",
        ar: "تحديثات مستقبلية",
      },
      {
        en: "Premium Assets",
        ar: "أصول ومحتويات مميزة",
      },
    ],
  },
];

function normalizeLocalizedValue(value) {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value)
  ) {
    return {
      en: value.en || "",
      ar: value.ar || "",
    };
  }

  return {
    en: typeof value === "string" ? value : "",
    ar: "",
  };
}

function normalizeFeatures(features) {
  // New format:
  // [
  //   { en: "...", ar: "..." }
  // ]

  if (Array.isArray(features)) {
    return features.map((feature) =>
      normalizeLocalizedValue(feature)
    );
  }

  // Legacy format:
  // {
  //   en: ["Feature 1", "Feature 2"],
  //   ar: ["ميزة 1", "ميزة 2"]
  // }

  if (
    features &&
    typeof features === "object" &&
    !Array.isArray(features)
  ) {
    const enFeatures = Array.isArray(features.en)
      ? features.en
      : [];

    const arFeatures = Array.isArray(features.ar)
      ? features.ar
      : [];

    const length = Math.max(
      enFeatures.length,
      arFeatures.length
    );

    return Array.from({ length }, (_, index) => ({
      en:
        typeof enFeatures[index] === "string"
          ? enFeatures[index]
          : "",

      ar:
        typeof arFeatures[index] === "string"
          ? arFeatures[index]
          : "",
    }));
  }

  return [];
}

function normalizePlan(plan) {
  return {
    ...plan,

    name: normalizeLocalizedValue(plan.name),

    description: normalizeLocalizedValue(
      plan.description
    ),

    features: normalizeFeatures(plan.features),

    price:
      plan.price === "" || plan.price == null
        ? 0
        : Number(plan.price) || 0,

    popular: Boolean(plan.popular),

    premium: Boolean(plan.premium),
  };
}

export function getPricing() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    const normalizedDefaults =
      defaultPricing.map(normalizePlan);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalizedDefaults)
    );

    return normalizedDefaults;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      throw new Error("Invalid pricing data");
    }

    return parsed.map(normalizePlan);
  } catch {
    const normalizedDefaults =
      defaultPricing.map(normalizePlan);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalizedDefaults)
    );

    return normalizedDefaults;
  }
}

export function savePricing(data) {
  const normalized = data.map(normalizePlan);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalized)
  );

  window.dispatchEvent(
    new Event("pricing-updated")
  );
}
export function resetPricing() {
  const normalizedDefaults =
    defaultPricing.map(normalizePlan);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalizedDefaults)
  );

  window.dispatchEvent(
    new Event("pricing-updated")
  );

  return normalizedDefaults;
}