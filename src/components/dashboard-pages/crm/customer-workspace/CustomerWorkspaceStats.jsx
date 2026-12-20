import {
  DollarSign,
  FileText,
  Package,
  ShoppingBag,
} from "lucide-react";

export default function CustomerWorkspaceStats({
  customer,
  customerProducts,
  lang,
}) {
  return (
    <>
      <div className="w-full min-w-0">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white break-words">
          {lang === "ar"
            ? "مساحة عمل العميل"
            : "Customer Workspace"}
        </h2>

        <p className="mt-1 text-sm text-slate-500 break-words">
          {lang === "ar"
            ? "إدارة البيانات والمحتوى المرتبط بهذا العميل."
            : "Manage data and content related to this customer."}
        </p>
      </div>

      <div className="w-full min-w-0 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="min-w-0 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <Package
            size={20}
            className="text-indigo-500"
          />

          <p className="mt-3 sm:mt-4 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white break-words">
            {customerProducts.length}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {lang === "ar" ? "المنتجات" : "Products"}
          </p>
        </div>

        <div className="min-w-0 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <ShoppingBag
            size={20}
            className="text-emerald-500"
          />

          <p className="mt-3 sm:mt-4 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
            0
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {lang === "ar" ? "الطلبات" : "Orders"}
          </p>
        </div>

        <div className="min-w-0 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <FileText
            size={20}
            className="text-purple-500"
          />

          <p className="mt-3 sm:mt-4 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
            0
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {lang === "ar" ? "المستندات" : "Documents"}
          </p>
        </div>

        <div className="min-w-0 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <DollarSign
            size={20}
            className="text-amber-500"
          />

          <p className="mt-3 sm:mt-4 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white break-words">
            ${Number(customer.revenue || 0)}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {lang === "ar"
              ? "قيمة العميل"
              : "Customer Value"}
          </p>
        </div>
      </div>
    </>
  );
}