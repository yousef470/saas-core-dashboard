
const STORAGE_KEY = "saas_job_titles";

const DEFAULT_JOB_TITLES = [
  "Founder",
  "CEO",
  "CTO",
  "Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Product Manager",
  "Marketing Manager",
  "Sales Manager",
  "Support",
  "Freelancer",
  "Student",
  "Other",
];

const normalizeTitles = (titles) => {
  if (!Array.isArray(titles)) {
    return [...DEFAULT_JOB_TITLES];
  }

  return titles
    .map((title) => String(title).trim())
    .filter(Boolean)
    .filter(
      (title, index, array) =>
        array.findIndex(
          (item) => item.toLowerCase() === title.toLowerCase()
        ) === index
    );
};

export const getJobTitles = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    const defaults = [...DEFAULT_JOB_TITLES];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }

  try {
    const parsed = JSON.parse(saved);

    const titles = normalizeTitles(parsed);

    if (titles.length === 0) {
      const defaults = [...DEFAULT_JOB_TITLES];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaults)
      );

      return defaults;
    }

    return titles;
  } catch (error) {
    console.error("Error loading job titles:", error);

    const defaults = [...DEFAULT_JOB_TITLES];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }
};

const saveJobTitles = (titles) => {
  const normalizedTitles = normalizeTitles(titles);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalizedTitles)
  );

  window.dispatchEvent(
    new CustomEvent("jobTitlesUpdated")
  );

  return normalizedTitles;
};

export const addJobTitle = (title) => {
  const normalizedTitle = String(title || "").trim();

  if (!normalizedTitle) {
    return {
      success: false,
      message: "Job title is required.",
    };
  }

  const currentTitles = getJobTitles();

  const exists = currentTitles.some(
    (item) =>
      item.toLowerCase() === normalizedTitle.toLowerCase()
  );

  if (exists) {
    return {
      success: false,
      message: "Job title already exists.",
    };
  }

  const updatedTitles = [
    ...currentTitles,
    normalizedTitle,
  ];

  saveJobTitles(updatedTitles);

  return {
    success: true,
    titles: updatedTitles,
  };
};

export const updateJobTitle = (
  oldTitle,
  newTitle
) => {
  const normalizedOldTitle = String(
    oldTitle || ""
  ).trim();

  const normalizedNewTitle = String(
    newTitle || ""
  ).trim();

  if (!normalizedOldTitle || !normalizedNewTitle) {
    return {
      success: false,
      message: "Job title is required.",
    };
  }

  const currentTitles = getJobTitles();

  const oldIndex = currentTitles.findIndex(
    (item) =>
      item.toLowerCase() ===
      normalizedOldTitle.toLowerCase()
  );

  if (oldIndex === -1) {
    return {
      success: false,
      message: "Job title not found.",
    };
  }

  const duplicate = currentTitles.some(
    (item, index) =>
      index !== oldIndex &&
      item.toLowerCase() ===
        normalizedNewTitle.toLowerCase()
  );

  if (duplicate) {
    return {
      success: false,
      message: "Job title already exists.",
    };
  }

  const updatedTitles = [...currentTitles];

  updatedTitles[oldIndex] = normalizedNewTitle;

  saveJobTitles(updatedTitles);

  return {
    success: true,
    titles: updatedTitles,
  };
};

export const deleteJobTitle = (title) => {
  const normalizedTitle = String(title || "").trim();

  if (!normalizedTitle) {
    return {
      success: false,
      message: "Job title is required.",
    };
  }

  const currentTitles = getJobTitles();

  const exists = currentTitles.some(
    (item) =>
      item.toLowerCase() ===
      normalizedTitle.toLowerCase()
  );

  if (!exists) {
    return {
      success: false,
      message: "Job title not found.",
    };
  }

  const updatedTitles = currentTitles.filter(
    (item) =>
      item.toLowerCase() !==
      normalizedTitle.toLowerCase()
  );

  saveJobTitles(updatedTitles);

  return {
    success: true,
    titles: updatedTitles,
  };
};

export const resetJobTitles = () => {
  const defaults = [...DEFAULT_JOB_TITLES];

  saveJobTitles(defaults);

  return defaults;
};

export { DEFAULT_JOB_TITLES };

export default getJobTitles;

