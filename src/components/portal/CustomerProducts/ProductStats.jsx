import {
  Package,
  Boxes,
  Layers,
} from "lucide-react";

import {
  ProductStat,
} from "./ProductUI";

export default function ProductStats({
  isArabic,
  totalProducts,
  activeProducts,
  totalStock,
}) {
  return (
    <section className="min-w-0">
      <div className="mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-200">
          {isArabic
            ? "نظرة عامة على المنتجات"
            : "Product Overview"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
        <ProductStat
          icon={Package}
          label={isArabic ? "إجمالي المنتجات" : "Total Products"}
          value={totalProducts}
        />

        <ProductStat
          icon={Boxes}
          label={isArabic ? "منتجات نشطة" : "Active Products"}
          value={activeProducts}
        />

        <ProductStat
          icon={Layers}
          label={isArabic ? "إجمالي المخزون" : "Total Stock"}
          value={totalStock}
        />
      </div>
    </section>
  );
}