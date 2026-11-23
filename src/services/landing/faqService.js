const STORAGE_KEY = "saas_core_faq";

const defaultFAQ = [
  {
    id: crypto.randomUUID(),
    question: {
      en: "Is this a complete SaaS application?",
      ar: "هل هذا تطبيق SaaS كامل؟",
    },
    answer: {
      en: "No. SaaS Core Pro is a premium React Admin Dashboard Template designed to help developers build SaaS applications much faster.",
      ar: "لا. SaaS Core Pro هو قالب لوحة تحكم React احترافي مصمم لمساعدة المطورين على بناء تطبيقات SaaS بشكل أسرع بكثير.",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    question: {
      en: "Can I use it for commercial projects?",
      ar: "هل يمكنني استخدامه في المشاريع التجارية؟",
    },
    answer: {
      en: "Yes. The Extended License allows unlimited commercial usage for client and business projects.",
      ar: "نعم. يتيح لك الترخيص الممتد (Extended License) استخدامه غير المحدود في المشاريع التجارية للعملاء والأعمال.",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    question: {
      en: "Do I get future updates?",
      ar: "هل أحصل على التحديثات المستقبلية؟",
    },
    answer: {
      en: "Yes. Both licenses include lifetime updates at no additional cost.",
      ar: "نعم. تتضمن كلا الرخصتين تحديثات مدى الحياة دون أي تكلفة إضافية.",
    },
    enabled: true,
  },
  {
    id: crypto.randomUUID(),
    question: {
      en: "Is the source code included?",
      ar: "هل الكود المصدري مشمول؟",
    },
    answer: {
      en: "Yes. Full React source code is included and well organized for customization.",
      ar: "نعم. الكود المصدري الكامل لـ React مشمول ومنظم بشكل ممتاز للتخصيص والتعديل.",
    },
    enabled: true,
  },
];

export function getFAQ() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFAQ));
    return defaultFAQ;
  }

  return JSON.parse(saved);
}

export function saveFAQ(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateFAQ(id, data) {
  const faq = getFAQ().map((item) =>
    item.id === id
      ? {
          ...item,
          ...data,
        }
      : item
  );

  saveFAQ(faq);

  return faq;
}

export function createFAQ(item) {
  const faq = [...getFAQ(), item];

  saveFAQ(faq);

  return faq;
}

export function deleteFAQ(id) {
  const faq = getFAQ().filter((item) => item.id !== id);

  saveFAQ(faq);

  return faq;
}

export function resetFAQ() {
  saveFAQ(defaultFAQ);

  return defaultFAQ;
}