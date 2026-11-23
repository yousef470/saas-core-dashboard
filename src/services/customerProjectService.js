const STORAGE_KEY = "customer_projects";

export const getCustomerProjects = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse customer projects:", error);
    return [];
  }
};

export const addCustomerProject = (project) => {
  const projects = getCustomerProjects();

  const newProject = {
    id: crypto.randomUUID(),
    ...project,
    createdAt: new Date().toISOString(),
  };

  const updated = [newProject, ...projects];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return newProject;
};

export const updateCustomerProject = (updatedProject) => {
  const projects = getCustomerProjects();

  const updated = projects.map((project) =>
    project.id === updatedProject.id
      ? {
          ...project,
          ...updatedProject,
          updatedAt: new Date().toISOString(),
        }
      : project
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated.find(
    (project) => project.id === updatedProject.id
  );
};

export const deleteCustomerProject = (id) => {
  const projects = getCustomerProjects();

  const updated = projects.filter(
    (project) => project.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
};