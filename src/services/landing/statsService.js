
const STORAGE_KEY = "saas_core_stats";

const defaultStats = [
  {
    id: crypto.randomUUID(),
    icon: "LayoutDashboard",
    value: "40+",
    title: {
      en: "Premium Pages",
      ar: "صفحات مميزة",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    icon: "Boxes",
    value: "150+",
    title: {
      en: "Reusable Components",
      ar: "مكونات قابلة لإعادة الاستخدام",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    icon: "Smartphone",
    value: "100%",
    title: {
      en: "Responsive Design",
      ar: "تصميم متجاوب",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    icon: "Moon",
    value: "Dark + RTL",
    title: {
      en: "Theme Support",
      ar: "دعم السمات",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    icon: "RefreshCcw",
    value: "Lifetime",
    title: {
      en: "Free Updates",
      ar: "تحديثات مجانية",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    icon: "Cpu",
    value: "React 19",
    title: {
      en: "Powered by Vite",
      ar: "مدعوم بواسطة Vite",
    },
    enabled: true,
  },
];

function normalizeStat(stat) {
  if (!stat || typeof stat !== "object") {
    return null;
  }

  return {
    ...stat,
    title:
      typeof stat.title === "object" && stat.title !== null
        ? {
            en: stat.title.en || "",
            ar: stat.title.ar || "",
          }
        : {
            en: stat.title || "",
            ar: "",
          },
  };
}

export function getStats() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultStats)
    );

    return defaultStats;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return defaultStats;
    }

    return parsed
      .map(normalizeStat)
      .filter(Boolean);
  } catch {
    return defaultStats;
  }
}

export function saveStats(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}

export function updateStat(id, data) {
  const stats = getStats().map((item) =>
    item.id === id
      ? {
          ...item,
          ...data,
        }
      : item
  );

  saveStats(stats);

  return stats;
}

export function createStat(stat) {
  const normalized = normalizeStat(stat);

  const newStat = {
    id: normalized?.id || crypto.randomUUID(),
    icon: normalized?.icon || "LayoutDashboard",
    value: normalized?.value || "",
    title: normalized?.title || {
      en: "",
      ar: "",
    },
    enabled:
      normalized?.enabled !== undefined
        ? normalized.enabled
        : true,
  };

  const stats = [...getStats(), newStat];

  saveStats(stats);

  return stats;
}

export function deleteStat(id) {
  const stats = getStats().filter(
    (item) => item.id !== id
  );

  saveStats(stats);

  return stats;
}

export function resetStats() {
  saveStats(defaultStats);

  return defaultStats;
}

