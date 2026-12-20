import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

export default function ProductsActionMenu({
  product,
  menuPosition,
  t,
  setSelectedProduct,
  handleEditProduct,
  setProductToDelete,
  closeMenu,
}) {
  if (!product || !menuPosition) return null;

  return (
    <div
      className="fixed z-[100] w-40 max-w-[calc(100vw-1rem)] p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl"
      style={{
        top: menuPosition.top,
        left: menuPosition.left,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => {
          setSelectedProduct(product);
          closeMenu();
        }}
        className="w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-700 dark:text-slate-200"
      >
        <Eye size={14} />
        {t.productsPage.buttons.view}
      </button>

      <button
        onClick={() => {
          handleEditProduct(product);
          closeMenu();
        }}
        className="w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 transition"
      >
        <Pencil size={14} />
        {t.productsPage.buttons.edit}
      </button>

      <button
        onClick={() => {
          setProductToDelete(product);
          closeMenu();
        }}
        className="w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition"
      >
        <Trash2 size={14} />
        {t.productsPage.buttons.delete}
      </button>
    </div>
  );
}