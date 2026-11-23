const STORAGE_KEY = "saas_core_footer";

const defaultFooter = {
  enabled: true,

  brandName: {
    en: "SaaS Core Pro",
    ar: "SaaS Core Pro",
  },

  description: {
    en: "A premium React admin dashboard template built to help developers launch modern SaaS products faster.",
    ar: "قالب React احترافي للوحة تحكم إدارية يساعد المطورين على إطلاق منتجات SaaS حديثة بشكل أسرع.",
  },

  copyright: {
    en: "© 2026 SaaS Core Pro. All rights reserved.",
    ar: "© 2026 SaaS Core Pro. جميع الحقوق محفوظة.",
  },

  columns: [
    {
      id: "product",

      title: {
        en: "Product",
        ar: "المنتج",
      },

      links: [
        {
          label: {
            en: "Features",
            ar: "المميزات",
          },
          href: "#features",
        },
        {
          label: {
            en: "Pricing",
            ar: "الأسعار",
          },
          href: "#pricing",
        },
        {
          label: {
            en: "Showcase",
            ar: "العروض",
          },
          href: "#showcase",
        },
      ],
    },

    {
      id: "company",

      title: {
        en: "Company",
        ar: "الشركة",
      },

      links: [
        {
          label: {
            en: "About",
            ar: "من نحن",
          },
          href: "#about",
        },
        {
          label: {
            en: "FAQ",
            ar: "الأسئلة الشائعة",
          },
          href: "#faq",
        },
        {
          label: {
            en: "Contact",
            ar: "تواصل معنا",
          },
          href: "#contact",
        },
      ],
    },

    {
      id: "resources",

      title: {
        en: "Resources",
        ar: "المصادر",
      },

      links: [
        {
          label: {
            en: "Documentation",
            ar: "التوثيق",
          },
          href: "#",
        },
        {
          label: {
            en: "GitHub",
            ar: "GitHub",
          },
          href: "#",
        },
        {
          label: {
            en: "Support",
            ar: "الدعم",
          },
          href: "#",
        },
      ],
    },
  ],

  social: {
    github: "#",
    twitter: "#",
    linkedin: "#",
  },

  legal: {
    privacy: {
      en: "Privacy",
      ar: "الخصوصية",
    },

    terms: {
      en: "Terms",
      ar: "الشروط",
    },

    license: {
      en: "License",
      ar: "الترخيص",
    },
  },
};

function normalizeText(value, fallback) {
  if (typeof value === "object" && value !== null) {
    return {
      ...fallback,
      ...value,
    };
  }

  return {
    ...fallback,
    en: value || fallback.en,
  };
}

function normalizeFooter(data) {
  const current = data || {};

  return {
    ...defaultFooter,
    ...current,

    brandName: normalizeText(
      current.brandName,
      defaultFooter.brandName
    ),

    description: normalizeText(
      current.description,
      defaultFooter.description
    ),

    copyright: normalizeText(
      current.copyright,
      defaultFooter.copyright
    ),

    columns: Array.isArray(current.columns)
      ? current.columns.map((column, columnIndex) => {
          const defaultColumn =
            defaultFooter.columns[columnIndex];

          return {
            ...column,

            title: normalizeText(
              column.title,
              defaultColumn?.title || {
                en: "",
                ar: "",
              }
            ),

            links: Array.isArray(column.links)
              ? column.links.map((link, linkIndex) => {
                  const defaultLink =
                    defaultColumn?.links?.[linkIndex];

                  return {
                    ...link,

                    label: normalizeText(
                      link.label,
                      defaultLink?.label || {
                        en: "",
                        ar: "",
                      }
                    ),
                  };
                })
              : [],
          };
        })
      : defaultFooter.columns,

    social: {
      ...defaultFooter.social,
      ...(current.social || {}),
    },

    legal: {
      ...defaultFooter.legal,

      privacy: normalizeText(
        current.legal?.privacy,
        defaultFooter.legal.privacy
      ),

      terms: normalizeText(
        current.legal?.terms,
        defaultFooter.legal.terms
      ),

      license: normalizeText(
        current.legal?.license,
        defaultFooter.legal.license
      ),
    },
  };
}

export function getFooter() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultFooter)
    );

    return defaultFooter;
  }

  try {
    const parsed = JSON.parse(saved);

    const normalized = normalizeFooter(parsed);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    return normalized;
  } catch {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultFooter)
    );

    return defaultFooter;
  }
}

export function saveFooter(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}

export function updateFooter(data) {
  const current = getFooter();

  const updated = {
    ...current,
    ...data,
  };

  saveFooter(updated);

  return updated;
}

export function resetFooter() {
  saveFooter(defaultFooter);

  return defaultFooter;
}