const STORAGE_KEY = "customer_product_sales";

export const getCustomerProductSales = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  try {
    const parsed = JSON.parse(data);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(
      "Failed to parse customer product sales:",
      error
    );

    return [];
  }
};

export const addCustomerProductSale = (sale) => {
  const sales = getCustomerProductSales();

  const newSale = {
    id: crypto.randomUUID(),
    ...sale,
  };

  const updated = [...sales, newSale];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return newSale;
};

export const updateCustomerProductSale = (
  updatedSale
) => {
  const sales = getCustomerProductSales();

  const updated = sales.map((sale) =>
    sale.id === updatedSale.id
      ? updatedSale
      : sale
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
};

export const deleteCustomerProductSale = (id) => {
  const sales = getCustomerProductSales();

  const updated = sales.filter(
    (sale) => sale.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
};