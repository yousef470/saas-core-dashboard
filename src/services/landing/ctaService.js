const STORAGE_KEY = "saas_core_cta";

const defaultCTA = {
  badge: {
    en: "Start Building Today",
    ar: "ابدأ البناء اليوم",
  },

  title: {
    en: "Launch Your SaaS Faster",
    ar: "أطلق مشروع SaaS الخاص بك بشكل أسرع",
  },

  description: {
    en: "Everything you need to build a modern SaaS dashboard in one premium template.",
    ar: "كل ما تحتاجه لبناء لوحة تحكم SaaS حديثة في قالب احترافي واحد.",
  },

  primaryText: {
    en: "Buy Now",
    ar: "اشترِ الآن",
  },

  primaryLink: "/checkout/standard",

  secondaryText: {
    en: "Live Demo",
    ar: "عرض مباشر",
  },

  secondaryLink: "/",

  enabled: true,
};

function normalizeCTA(data) {
  return {
    ...defaultCTA,
    ...data,

    badge:
      typeof data?.badge === "object"
        ? {
            ...defaultCTA.badge,
            ...data.badge,
          }
        : {
            ...defaultCTA.badge,
            en: data?.badge || defaultCTA.badge.en,
          },

    title:
      typeof data?.title === "object"
        ? {
            ...defaultCTA.title,
            ...data.title,
          }
        : {
            ...defaultCTA.title,
            en: data?.title || defaultCTA.title.en,
          },

    description:
      typeof data?.description === "object"
        ? {
            ...defaultCTA.description,
            ...data.description,
          }
        : {
            ...defaultCTA.description,
            en: data?.description || defaultCTA.description.en,
          },

    primaryText:
      typeof data?.primaryText === "object"
        ? {
            ...defaultCTA.primaryText,
            ...data.primaryText,
          }
        : {
            ...defaultCTA.primaryText,
            en: data?.primaryText || defaultCTA.primaryText.en,
          },

    secondaryText:
      typeof data?.secondaryText === "object"
        ? {
            ...defaultCTA.secondaryText,
            ...data.secondaryText,
          }
        : {
            ...defaultCTA.secondaryText,
            en: data?.secondaryText || defaultCTA.secondaryText.en,
          },
  };
}

export function getCTA() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultCTA)
    );

    return defaultCTA;
  }

  try {
    const parsed = JSON.parse(saved);

    const normalized = normalizeCTA(parsed);

    // Keep LocalStorage compatible with the new structure
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    return normalized;
  } catch {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultCTA)
    );

    return defaultCTA;
  }
}

export function saveCTA(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}

export function updateCTA(data) {
  const updated = {
    ...getCTA(),
    ...data,
  };

  saveCTA(updated);

  return updated;
}

export function resetCTA() {
  saveCTA(defaultCTA);

  return defaultCTA;
}