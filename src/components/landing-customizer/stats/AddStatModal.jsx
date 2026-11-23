import { useState } from "react";
import useStats from "../../../hooks/useStats";
import useTheme from "../../../hooks/useTheme";
import { X, Hash, Smile, Type } from "lucide-react";

export default function AddStatModal({ isOpen, onClose }) {
  const { createStat } = useStats();
  const { t } = useTheme();

  const [formData, setFormData] = useState({
    icon: "LayoutDashboard",
    value: "",
    titleEn: "",
    titleAr: "",
    enabled: true,
  });

  const management = t?.statsManagement || {};

  if (!isOpen) return null;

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

    // Reset Form
    setFormData({
      icon: "LayoutDashboard",
      value: "",
      titleEn: "",
      titleAr: "",
      enabled: true,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-white/10">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {management.addModalTitle || "Add New Statistic"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Value & Icon Grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Value */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <Hash className="h-3 w-3 text-indigo-500" />
                <span>{management?.card?.value || "Value"}</span>
              </label>
              <input
                type="text"
                required
                placeholder="100+"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
              />
            </div>

            {/* Icon Selection */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <Smile className="h-3 w-3 text-indigo-500" />
                <span>{management?.card?.icon || "Icon"}</span>
              </label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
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
              <span>{management?.card?.english || "English Title"}</span>
            </label>
            <input
              type="text"
              placeholder="Premium Pages"
              value={formData.titleEn}
              onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Arabic Title */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Type className="h-3 w-3 text-indigo-500" />
              <span>{management?.card?.arabic || "Arabic Title"}</span>
            </label>
            <input
              type="text"
              dir="rtl"
              placeholder="صفحات مميزة"
              value={formData.titleAr}
              onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* Status Toggle */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-3 dark:border-white/10 dark:bg-white/5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {management?.card?.active || "Active"}
            </span>
            <label className="relative inline-flex shrink-0 cursor-pointer items-center">
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                className="peer sr-only"
              />
              <div className="peer h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
            </label>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
            >
              {management.cancel || "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 active:scale-95"
            >
              {management.save || "Save Stat"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}