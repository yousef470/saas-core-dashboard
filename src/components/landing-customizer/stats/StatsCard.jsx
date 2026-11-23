import useStats from "../../../hooks/useStats";
import useTheme from "../../../hooks/useTheme";

import {
  LayoutDashboard,
  Boxes,
  Smartphone,
  Moon,
  RefreshCcw,
  Cpu,
  Trash2,
  Hash,
  Smile,
  Type,
} from "lucide-react";

const ICON_MAP = {
  LayoutDashboard,
  Boxes,
  Smartphone,
  Moon,
  RefreshCcw,
  Cpu,
};

export default function StatsCard({ stat }) {
  const { updateStat, deleteStat } = useStats();
  const { t, lang } = useTheme();

  const management = t?.statsManagement?.card || {};
  const currentLang = lang === "ar" ? "ar" : "en";

  const SelectedIcon = ICON_MAP[stat.icon] || LayoutDashboard;

  const titleObject =
    typeof stat.title === "object" && stat.title !== null
      ? {
          en: stat.title.en || "",
          ar: stat.title.ar || "",
        }
      : {
          en: stat.title || "",
          ar: "",
        };

  const handleTitleChange = (langKey, value) => {
    updateStat(stat.id, {
      title: {
        ...titleObject,
        [langKey]: value,
      },
    });
  };

  const previewTitle =
    titleObject[currentLang] ||
    titleObject.en ||
    titleObject.ar ||
    management.untitled ||
    "Untitled Stat";

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-indigo-500/30 dark:border-white/10 dark:bg-white/5">
      
      {/* Card Header */}
      <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3.5 dark:border-white/10">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
            <SelectedIcon className="h-5 w-5" />
          </div>

          <div className="truncate">
            <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {previewTitle}
            </h3>

            <span className={`text-[11px] font-semibold ${stat.enabled ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}`}>
              {stat.enabled ? (management.active || "Active") : (management.disabled || "Disabled")}
            </span>
          </div>
        </div>

        {/* Toggle Switch */}
        <label className="relative inline-flex shrink-0 cursor-pointer items-center">
          <input
            type="checkbox"
            checked={stat.enabled}
            onChange={(e) =>
              updateStat(stat.id, {
                enabled: e.target.checked,
              })
            }
            className="peer sr-only"
          />

          <div className="peer h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
        </label>
      </div>

      {/* Form Fields */}
      <div className="space-y-3.5">
        {/* Value & Icon */}
        <div className="grid grid-cols-2 gap-3">
          {/* Value */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Hash className="h-3 w-3 text-indigo-500" />
              <span>{management.value || "Value"}</span>
            </label>

            <input
              type="text"
              value={stat.value || ""}
              onChange={(e) =>
                updateStat(stat.id, {
                  value: e.target.value,
                })
              }
              placeholder="40+"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Icon */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Smile className="h-3 w-3 text-indigo-500" />
              <span>{management.icon || "Icon"}</span>
            </label>

            <select
              value={stat.icon || "LayoutDashboard"}
              onChange={(e) =>
                updateStat(stat.id, {
                  icon: e.target.value,
                })
              }
              className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
            >
              <option value="LayoutDashboard">Dashboard</option>
              <option value="Boxes">Boxes</option>
              <option value="Smartphone">Smartphone</option>
              <option value="Moon">Moon</option>
              <option value="RefreshCcw">Refresh</option>
              <option value="Cpu">Cpu</option>
            </select>
          </div>
        </div>

        {/* English Title */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <Type className="h-3 w-3 text-indigo-500" />
            <span>{management.english || "English Title"}</span>
          </label>

          <input
            type="text"
            value={titleObject.en}
            onChange={(e) => handleTitleChange("en", e.target.value)}
            placeholder="Premium Pages"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
          />
        </div>

        {/* Arabic Title */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <Type className="h-3 w-3 text-indigo-500" />
            <span>{management.arabic || "Arabic Title"}</span>
          </label>

          <input
            type="text"
            dir="rtl"
            value={titleObject.ar}
            onChange={(e) => handleTitleChange("ar", e.target.value)}
            placeholder="صفحات مميزة"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Current Language Preview */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-indigo-500/10 bg-indigo-500/5 px-3 py-2">
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {management.preview || "Preview"}
        </span>

        <span className="truncate text-xs font-bold text-indigo-600 dark:text-indigo-400">
          {previewTitle}
        </span>
      </div>

      {/* Delete Action */}
      <div className="mt-4 flex justify-end border-t border-slate-200 pt-3 dark:border-white/10">
        <button
          type="button"
          onClick={() => deleteStat(stat.id)}
          className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>{management.delete || "Delete"}</span>
        </button>
      </div>
    </div>
  );
}