import { useMemo, useState } from "react";

import useStats from "../../../hooks/useStats";
import useTheme from "../../../hooks/useTheme";

import {
  X,
  Hash,
  Smile,
  Type,
  Search,
  Check,
} from "lucide-react";

import { featureIcons } from "../../../data/featureIcons";

export default function AddStatModal({ isOpen, onClose }) {
  const { createStat } = useStats();
  const { t } = useTheme();

  const [iconSearch, setIconSearch] = useState("");

  const [formData, setFormData] = useState({
    icon: "LayoutDashboard",
    value: "",
    titleEn: "",
    titleAr: "",
    enabled: true,
  });

  const management = t?.statsManagement || {};

  const filteredIcons = useMemo(() => {
    const query = iconSearch.trim().toLowerCase();

    if (!query) return featureIcons;

    return featureIcons.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.keywords.toLowerCase().includes(query)
      );
    });
  }, [iconSearch]);

  if (!isOpen) return null;

  const handleIconSelect = (iconName) => {
    setFormData((prev) => ({
      ...prev,
      icon: iconName,
    }));
  };

  const selectedIcon =
    featureIcons.find((item) => item.name === formData.icon) ||
    featureIcons[0];

  const SelectedIcon = selectedIcon.icon;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.value || (!formData.titleEn && !formData.titleAr)) return;

    createStat({
      id: crypto.randomUUID(),
      icon: formData.icon || "LayoutDashboard",
      value: formData.value,
      title: {
        en: formData.titleEn || formData.titleAr,
        ar: formData.titleAr || formData.titleEn,
      },
      enabled: formData.enabled,
    });

    setFormData({
      icon: "LayoutDashboard",
      value: "",
      titleEn: "",
      titleAr: "",
      enabled: true,
    });

    setIconSearch("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] !mt-0 flex items-center justify-center overflow-x-hidden overflow-y-auto bg-slate-900/60 p-3 backdrop-blur-sm animate-in fade-in duration-200 sm:p-4">
      <div className="my-auto w-full max-w-md min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:rounded-3xl">

        {/* Modal Header */}
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-white/10 sm:px-6 sm:py-4">
          <h2 className="min-w-0 break-words text-sm font-bold text-slate-900 dark:text-white sm:text-base">
            {management.addModalTitle || "Add New Statistic"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form
          onSubmit={handleSubmit}
          className="max-h-[calc(100dvh-100px)] space-y-4 overflow-y-auto p-4 sm:p-6"
        >
          {/* Value */}
          <div className="min-w-0">
            <label className="mb-1.5 flex min-w-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 sm:text-xs">
              <Hash className="h-3 w-3 shrink-0 text-indigo-500" />
              <span className="break-words">
                {management?.card?.value || "Value"}
              </span>
            </label>

            <input
              type="text"
              required
              placeholder="100+"
              value={formData.value}
              onChange={(e) =>
                setFormData({ ...formData, value: e.target.value })
              }
              className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Icon Selection */}
          <div className="min-w-0 space-y-3">
            <label className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 sm:text-xs">
              <Smile className="h-3 w-3 shrink-0 text-indigo-500" />
              <span>
                {management?.card?.icon || "Choose Icon"}
              </span>
            </label>

            {/* Selected Icon Preview */}
            <div className="flex min-h-[48px] items-center gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 dark:border-indigo-500/30 dark:bg-indigo-500/10">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <SelectedIcon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-slate-800 dark:text-white">
                  {selectedIcon.name}
                </p>

                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {featureIcons.length} icons available
                </p>
              </div>

              <Check
                size={16}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />
            </div>

            {/* Icon Search */}
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                placeholder="Search icons by name or keyword..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pe-4 ps-10 text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
              />
            </div>

            {/* Icons Grid */}
            <div className="grid max-h-48 grid-cols-4 gap-2 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-6">
              {filteredIcons.map(({ name, icon: Icon }) => {
                const isSelected = formData.icon === name;

                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => handleIconSelect(name)}
                    title={name}
                    aria-label={`Select ${name} icon`}
                    aria-pressed={isSelected}
                    className={`group relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border p-2.5 transition-all duration-200 ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-100 text-indigo-700 shadow-sm dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-300"
                        : "border-transparent bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-100 hover:text-indigo-600 dark:bg-white/5 dark:text-slate-400 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-indigo-400"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.8} />

                    <span className="w-full truncate text-[9px] font-medium">
                      {name}
                    </span>

                    {isSelected && (
                      <span className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}

              {filteredIcons.length === 0 && (
                <div className="col-span-full py-6 text-center">
                  <Search
                    size={22}
                    className="mx-auto mb-2 text-slate-400"
                  />

                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    No icons found
                  </p>

                  <button
                    type="button"
                    onClick={() => setIconSearch("")}
                    className="mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* English Title */}
          <div className="min-w-0">
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Type className="h-3 w-3 shrink-0 text-indigo-500" />
              <span>{management?.card?.english || "English Title"}</span>
            </label>

            <input
              type="text"
              placeholder="Premium Pages"
              value={formData.titleEn}
              onChange={(e) =>
                setFormData({ ...formData, titleEn: e.target.value })
              }
              className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Arabic Title */}
          <div className="min-w-0">
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Type className="h-3 w-3 shrink-0 text-indigo-500" />
              <span>{management?.card?.arabic || "Arabic Title"}</span>
            </label>

            <input
              type="text"
              dir="rtl"
              placeholder="صفحات مميزة"
              value={formData.titleAr}
              onChange={(e) =>
                setFormData({ ...formData, titleAr: e.target.value })
              }
              className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Status Toggle */}
          <div className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 dark:border-white/10 dark:bg-white/5">
            <span className="min-w-0 break-words text-xs font-bold text-slate-700 dark:text-slate-300">
              {management?.card?.active || "Active"}
            </span>

            <label className="relative inline-flex shrink-0 cursor-pointer items-center">
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) =>
                  setFormData({ ...formData, enabled: e.target.checked })
                }
                className="peer sr-only"
              />

              <div className="peer h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
            </label>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 sm:w-auto"
            >
              {management.cancel || "Cancel"}
            </button>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-95 sm:w-auto"
            >
              {management.save || "Save Stat"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}