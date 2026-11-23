
import { Search } from "lucide-react";

function ChatHeader({
  title,
  subtitle,
  searchTerm,
  setSearchTerm,
  searchPlaceholder,
  isRtl,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* PAGE TITLE */}
      <div className="min-w-0">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>

        <p className="mt-1 text-xs md:text-sm text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      </div>

      {/* SEARCH */}
      <div className="relative w-full sm:w-auto shrink-0">
        <Search
          size={15}
          className={`absolute top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none ${
            isRtl
              ? "right-3.5"
              : "left-3.5"
          }`}
        />

        <input
          type="text"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          placeholder={
            searchPlaceholder
          }
          className={`w-full sm:w-72 md:w-80 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all ${
            isRtl
              ? "pr-10 pl-3.5"
              : "pl-10 pr-3.5"
          }`}
        />
      </div>
    </div>
  );
}

export default ChatHeader;
