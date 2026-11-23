import { getUsers } from "../services/userService";
import { getProducts } from "../services/productService";
import { getOrders } from "../services/orderService";
import { getRevenueStats } from "../services/crmService";

export default function useLandingStats() {
  const revenue = getRevenueStats();

return {
  totalUsers: getUsers().length,
  totalProducts: getProducts().length,
  totalOrders: getOrders().length,
  totalRevenue: revenue.totalRevenue,
};
}