export default function EmptyState({ icon, title, description }) {
  return (
    <div
      className="
        min-w-0 overflow-hidden
        rounded-3xl
        border border-dashed border-slate-300
        bg-white
        px-4 py-10 sm:px-6 sm:py-14
        text-center
        dark:border-slate-700
        dark:bg-slate-900
      "
    >
      <div
        className="
          mx-auto flex h-14 w-14 sm:h-16 sm:w-16
          items-center justify-center
          rounded-2xl
          bg-slate-100
          text-slate-500
          dark:bg-slate-800
          dark:text-slate-400
        "
      >
        {icon}
      </div>

      <h3 className="mt-5 break-words text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-md break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}