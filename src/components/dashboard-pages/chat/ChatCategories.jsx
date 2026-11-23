import { motion } from "framer-motion";

function ChatCategories({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="w-full min-w-0 overflow-hidden">
      <div className="grid w-full min-w-0 grid-cols-4 gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              title={cat.label}
              aria-pressed={isActive}
              onClick={() => onCategoryChange(cat.id)}
              className={`relative w-full min-w-0 h-9 px-1 sm:px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 ${
                isActive
                  ? "text-indigo-700 dark:text-indigo-300 font-semibold"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeChatCategory"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 30,
                  }}
                  className="absolute inset-0 rounded-xl bg-white dark:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-600"
                />
              )}

              <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-1.5 min-w-0 max-w-full">
                <Icon
                  size={14}
                  strokeWidth={isActive ? 2.4 : 2}
                  className="shrink-0"
                />

                <span className="min-w-0 truncate text-[10px]">
                  {cat.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ChatCategories;