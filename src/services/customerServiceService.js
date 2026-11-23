const STORAGE_KEY = "customer_services";

export const getCustomerServices = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse customer services:", error);
    return [];
  }
};

export const addCustomerService = (service) => {
  const services = getCustomerServices();

  const newService = {
    id: crypto.randomUUID(),
    ...service,
    createdAt: new Date().toISOString(),
  };

  const updated = [newService, ...services];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return newService;
};

export const updateCustomerService = (updatedService) => {
  const services = getCustomerServices();

  const updated = services.map((service) =>
    service.id === updatedService.id
      ? {
          ...service,
          ...updatedService,
          updatedAt: new Date().toISOString(),
        }
      : service
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return updated.find(
    (service) => service.id === updatedService.id
  );
};

export const deleteCustomerService = (id) => {
  const services = getCustomerServices();

  const updated = services.filter(
    (service) => service.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return updated;
};