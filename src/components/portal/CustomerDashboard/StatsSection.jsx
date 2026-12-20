import {
  ShoppingBag,
  DollarSign,
  Package,
  FolderKanban,
} from "lucide-react";

import { StatCard } from "./DashboardUI";

export default function StatsSection({
  orders,
  totalSpent,
  products,
  projects,
  isArabic,
}) {
  return (
    <div className="grid min-w-0 grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard
        title={isArabic ? "إجمالي الطلبات" : "Total Orders"}
        value={orders.length}
        icon={<ShoppingBag size={21} />}
      />

      <StatCard
        title={isArabic ? "إجمالي المدفوعات" : "Total Spent"}
        value={`$${totalSpent.toFixed(2)}`}
        icon={<DollarSign size={21} />}
      />

      <StatCard
        title={isArabic ? "منتجاتي" : "My Products"}
        value={products.length}
        icon={<Package size={21} />}
        to="/portal/products"
      />

      <StatCard
        title={isArabic ? "مشاريعي" : "My Projects"}
        value={projects.length}
        icon={<FolderKanban size={21} />}
        to="/portal/services"
      />
    </div>
  );
}