const STORAGE_KEY = "saas_core_testimonials";

const defaultTestimonials = [
  {
    id: "testimonial-john-carter",

    name: {
      en: "John Carter",
      ar: "جون كارتر",
    },

    role: {
      en: "CEO, NovaTech",
      ar: "الرئيس التنفيذي، NovaTech",
    },

    avatar: null,

    rating: 5,

    quote: {
      en: "This dashboard saved us weeks of development. Clean code and amazing design.",
      ar: "لوحة التحكم دي وفرت علينا أسابيع من التطوير. كود نظيف وتصميم رائع.",
    },

    enabled: true,
  },

  {
    id: "testimonial-sarah-wilson",

    name: {
      en: "Sarah Wilson",
      ar: "سارة ويلسون",
    },

    role: {
      en: "Product Manager",
      ar: "مديرة منتجات",
    },

    avatar: null,

    rating: 5,

    quote: {
      en: "One of the best admin templates I've ever purchased.",
      ar: "واحد من أفضل قوالب لوحات التحكم التي قمت بشرائها.",
    },

    enabled: true,
  },

  {
    id: "testimonial-michael-brown",

    name: {
      en: "Michael Brown",
      ar: "مايكل براون",
    },

    role: {
      en: "Startup Founder",
      ar: "مؤسس شركة ناشئة",
    },

    avatar: null,

    rating: 5,

    quote: {
      en: "Beautiful UI, responsive, and extremely easy to customize.",
      ar: "واجهة مستخدم جميلة ومتجاوبة وسهلة جدًا في التخصيص.",
    },

    enabled: true,
  },
];

const normalizeLocalizedValue = (value) => {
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
};

function normalizeTestimonial(testimonial) {
  return {
    ...testimonial,

    id:
      testimonial.id ||
      crypto.randomUUID(),

    name: normalizeLocalizedValue(
      testimonial.name
    ),

    role: normalizeLocalizedValue(
      testimonial.role
    ),

    quote: normalizeLocalizedValue(
      testimonial.quote
    ),

    avatar:
      testimonial.avatar || null,

    rating:
      testimonial.rating == null
        ? 5
        : Number(testimonial.rating) || 5,

    enabled:
      testimonial.enabled !== false,
  };
}

function normalizeTestimonials(data) {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.map(normalizeTestimonial);
}

export function getTestimonials() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultTestimonials)
    );

    return defaultTestimonials;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      throw new Error(
        "Invalid testimonials data"
      );
    }

    const normalized =
      normalizeTestimonials(parsed);

    /*
     * Save normalized data again.
     *
     * This is important because old testimonials
     * may still have:
     *
     * name: "John"
     *
     * instead of:
     *
     * name: {
     *   en: "John",
     *   ar: ""
     * }
     */
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    return normalized;
  } catch {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultTestimonials)
    );

    return defaultTestimonials;
  }
}

export function saveTestimonials(data) {
  const normalized =
    normalizeTestimonials(data);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalized)
  );

  return normalized;
}

export function updateTestimonial(id, data) {
  const testimonials =
    getTestimonials().map((item) =>
      item.id === id
        ? normalizeTestimonial({
            ...item,
            ...data,
          })
        : item
    );

  return saveTestimonials(
    testimonials
  );
}

export function createTestimonial(item) {
  const testimonial =
    normalizeTestimonial(item);

  const testimonials = [
    ...getTestimonials(),
    testimonial,
  ];

  return saveTestimonials(
    testimonials
  );
}

export function deleteTestimonial(id) {
  const testimonials =
    getTestimonials().filter(
      (item) => item.id !== id
    );

  return saveTestimonials(
    testimonials
  );
}

export function resetTestimonials() {
  const normalized =
    normalizeTestimonials(
      defaultTestimonials
    );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalized)
  );

  return normalized;
}