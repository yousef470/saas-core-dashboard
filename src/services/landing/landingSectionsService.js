const STORAGE_KEY = "saas_core_landing_sections";

const defaultSections = {
  navbar: true,
  hero: true,
  stats: true,
  features: true,
  showcase: true,
  pricing: true,
  testimonials: true,
  faq: true,
  integrations: true,
  cta: true,
  footer: true,
};

export function getLandingSections() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultSections)
    );

    return defaultSections;
  }

  try {
    return {
      ...defaultSections,
      ...JSON.parse(saved),
    };
  } catch {
    return defaultSections;
  }
}

export function saveLandingSections(data) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data)
  );
}

export function updateLandingSection(id, enabled) {
  const current = getLandingSections();

  const updated = {
    ...current,
    [id]: enabled,
  };

  saveLandingSections(updated);

  return updated;
}

export function resetLandingSections() {
  saveLandingSections(defaultSections);

  return defaultSections;
}