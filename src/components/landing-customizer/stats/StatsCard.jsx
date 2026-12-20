import { useMemo, useState } from "react";

import useStats from "../../../hooks/useStats";
import useTheme from "../../../hooks/useTheme";

import {
  Trash2,
  Hash,
  Smile,
  Type,
  Search,
  ChevronDown,
} from "lucide-react";

import { featureIcons } from "../../../data/featureIcons";

export default function StatsCard({ stat }) {
  const { updateStat, deleteStat } = useStats();
  const { t, lang } = useTheme();

  const [iconSearch, setIconSearch] = useState("");
  const [showIcons, setShowIcons] = useState(false);

  const management = t?.statsManagement?.card || {};
  const currentLang = lang === "ar" ? "ar" : "en";

  const selectedIcon =
    featureIcons.find((item) => item.name === stat.icon) ||
    featureIcons.find((item) => item.name === "LayoutDashboard") ||
    featureIcons[0];

  const SelectedIcon = selectedIcon?.icon;

  const filteredIcons = useMemo(() => {
    const search = iconSearch.toLowerCase().trim();

    if (!search) return featureIcons;

    return featureIcons.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.keywords?.toLowerCase().includes(search)
    );
  }, [iconSearch]);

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

  const handleIconChange = (iconName) => {
    updateStat(stat.id, {
      icon: iconName,
    });

    setShowIcons(false);
    setIconSearch("");
  };

  const previewTitle =
    titleObject[currentLang] ||
    titleObject.en ||
    titleObject.ar ||
    management.untitled ||
    "Untitled Stat";

  return (
    <div className="relative flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-200 hover:border-indigo-500/30 sm:rounded-3xl sm:p-5 dark:border-white/10 dark:bg-white/5">

      {/* Card Header */}
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 border-b border-slate-200 pb-3.5 dark:border-white/10">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 sm:h-10 sm:w-10 sm:rounded-2xl dark:bg-indigo-500/20 dark:text-indigo-400">
            {SelectedIcon && <SelectedIcon className="h-5 w-5" />}
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-sm font-bold text-slate-900 dark:text-white">
              {previewTitle}
            </h3>

            <span
              className={`text-[11px] font-semibold ${
                stat.enabled
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-slate-400"
              }`}
            >
              {stat.enabled
                ? management.active || "Active"
                : management.disabled || "Disabled"}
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

          <div className="peer relative h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
        </label>
      </div>

      {/* Form Fields */}
      <div className="min-w-0 space-y-3.5">

        {/* Value & Icon */}
        <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-3">

          {/* Value */}
          <div className="min-w-0">
            <label className="mb-1.5 flex min-w-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 sm:text-xs dark:text-slate-400">
              <Hash className="h-3 w-3 shrink-0 text-indigo-500" />
              <span className="break-words">
                {management.value || "Value"}
              </span>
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
              className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 sm:px-3.5 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Icon */}
          <div className="relative min-w-0">
            <label className="mb-1.5 flex min-w-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 sm:text-xs dark:text-slate-400">
              <Smile className="h-3 w-3 shrink-0 text-indigo-500" />
              <span className="break-words">
                {management.icon || "Icon"}
              </span>
            </label>

            <button
              type="button"
              onClick={() => setShowIcons((prev) => !prev)}
              className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-xs font-medium text-slate-900 outline-none hover:border-indigo-400 focus:border-indigo-500 sm:px-3 dark:border-white/10 dark:bg-slate-800 dark:text-white"
            >
              <span className="flex min-w-0 items-center gap-2">
                {SelectedIcon && (
                  <SelectedIcon className="h-4 w-4 shrink-0 text-indigo-500" />
                )}

                <span className="truncate">
                  {stat.icon || "LayoutDashboard"}
                </span>
              </span>

              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 ${
                  showIcons ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Floating Icon Picker Panel */}
            {showIcons && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 min-w-[240px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/30">

                {/* Panel Header */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-white">
                    Select Icon
                  </span>

                  <span className="text-[10px] text-slate-400">
                    {filteredIcons.length} icons
                  </span>
                </div>

                {/* Search */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    type="text"
                    value={iconSearch}
                    onChange={(e) => setIconSearch(e.target.value)}
                    placeholder="Search icons..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                {/* Icons Grid */}
                <div className="grid max-h-48 grid-cols-5 gap-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid-cols-6">
                  {filteredIcons.map((item) => {
                    const Icon = item.icon;
                    const isSelected = stat.icon === item.name;

                    return (
                      <button
                        key={item.name}
                        type="button"
                        title={item.name}
                        onClick={() => handleIconChange(item.name)}
                        className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border p-2 outline-none ${
                          isSelected
                            ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                            : "border-slate-200 bg-slate-50 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-indigo-400"
                        }`}
                      >
                        <Icon className="h-5 w-5 shrink-0" />

                        <span className="w-full truncate text-[9px] font-medium">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {filteredIcons.length === 0 && (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    No icons found.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* English Title */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <Type className="h-3 w-3 shrink-0 text-indigo-500" />
            <span>{management.english || "English Title"}</span>
          </label>

          <input
            type="text"
            value={titleObject.en}
            onChange={(e) => handleTitleChange("en", e.target.value)}
            placeholder="Premium Pages"
            className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
          />
        </div>

        {/* Arabic Title */}
        <div className="min-w-0">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <Type className="h-3 w-3 shrink-0 text-indigo-500" />
            <span>{management.arabic || "Arabic Title"}</span>
          </label>

          <input
            type="text"
            dir="rtl"
            value={titleObject.ar}
            onChange={(e) => handleTitleChange("ar", e.target.value)}
            placeholder="صفحات مميزة"
            className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
          />
        </div>
      </div>

      {/* Current Language Preview */}
      <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-500/10 bg-indigo-500/5 px-3 py-2">
        <span className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {management.preview || "Preview"}
        </span>

        <span className="min-w-0 break-words text-right text-xs font-bold text-indigo-600 dark:text-indigo-400">
          {previewTitle}
        </span>
      </div>

      {/* Delete Action */}
      <div className="mt-4 flex justify-end border-t border-slate-200 pt-3 dark:border-white/10">
        <button
          type="button"
          onClick={() => deleteStat(stat.id)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
        >
          <Trash2 className="h-3.5 w-3.5 shrink-0" />
          <span>{management.delete || "Delete"}</span>
        </button>
      </div>
    </div>
  );
}