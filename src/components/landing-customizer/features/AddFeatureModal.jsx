import { useMemo, useState } from "react";

import useFeatures from "../../../hooks/useFeatures";
import useTheme from "../../../hooks/useTheme";

import {
  X,
  Plus,
  Trash2,
  Image as ImageIcon,
  Search,
  Check,
} from "lucide-react";

import { featureIcons } from "../../../data/featureIcons";

export default function AddFeatureModal({
  open,
  onClose,
  feature,
  form,
  setForm,
}) {
  const { createFeature, updateFeature } = useFeatures();
  const { t } = useTheme();

  const [iconSearch, setIconSearch] = useState("");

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

  if (!open) return null;

  // Multi-language text updates
  const handleTitleChange = (lang, value) => {
    setForm((prev) => ({
      ...prev,
      title: {
        ...prev.title,
        [lang]: value,
      },
    }));
  };

  const handleDescriptionChange = (lang, value) => {
    setForm((prev) => ({
      ...prev,
      description: {
        ...prev.description,
        [lang]: value,
      },
    }));
  };

  // Field updates for non-localized state
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Icon selection
  const handleIconSelect = (iconName) => {
    setForm((prev) => ({
      ...prev,
      icon: iconName,
    }));
  };

  // Bullet Handlers per language
  const handleBulletChange = (lang, index, value) => {
    setForm((prev) => ({
      ...prev,
      bullets: {
        ...prev.bullets,
        [lang]: (prev.bullets[lang] || []).map((bullet, i) =>
          i === index ? value : bullet
        ),
      },
    }));
  };

  const addBullet = (lang) => {
    setForm((prev) => ({
      ...prev,
      bullets: {
        ...prev.bullets,
        [lang]: [...(prev.bullets[lang] || []), ""],
      },
    }));
  };

  const removeBullet = (lang, index) => {
    setForm((prev) => ({
      ...prev,
      bullets: {
        ...prev.bullets,
        [lang]: (prev.bullets[lang] || []).filter((_, i) => i !== index),
      },
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setForm((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = () => {
    const titleEn =
      typeof form.title === "object" ? form.title?.en : form.title;

    if (!titleEn || !titleEn.trim()) return;

    if (feature) {
      updateFeature(feature.id, form);
    } else {
      createFeature(form);
    }

    setForm({
      title: { en: "", ar: "" },
      description: { en: "", ar: "" },
      category: "Core",
      image: "",
      icon: "LayoutDashboard",
      bullets: { en: ["", "", ""], ar: ["", "", ""] },
    });

    setIconSearch("");
    onClose();
  };

  const selectedIcon =
    featureIcons.find((item) => item.name === form.icon) || featureIcons[0];

  const SelectedIcon = selectedIcon.icon;

  return (
    <div className="fixed inset-0 z-[9999] !mt-0 flex items-center justify-center overflow-x-hidden overflow-y-auto bg-slate-900/60 p-2 backdrop-blur-md dark:bg-black/80 sm:p-4">
      {/* Modal Container */}
      <div className="relative my-auto flex max-h-[calc(100dvh-16px)] w-full min-w-0 max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl transition-all dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 sm:max-h-[90dvh] sm:rounded-3xl">
        {/* Header */}
        <div className="flex min-w-0 shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-white/10 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <h2 className="break-words text-base font-bold tracking-wide text-slate-900 dark:text-white sm:text-xl">
              {feature
                ? t?.featureModal?.editTitle || "Edit Feature"
                : t?.featureModal?.createTitle || "Create New Feature"}
            </h2>

            <p className="mt-1 break-words text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 sm:text-xs">
              {feature
                ? t?.featureModal?.editSubtitle ||
                  "Update your feature details below"
                : t?.featureModal?.createSubtitle ||
                  "Fill in the form to publish a new feature"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-white/10 dark:text-slate-400 dark:hover:bg-white/20 dark:hover:text-white sm:h-9 sm:w-9"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 custom-scrollbar sm:space-y-6 sm:p-6">
          {/* Title Inputs Grid */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {/* English Title */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.englishTitle || "English Title"}{" "}
                <span className="text-indigo-500">*</span>
              </label>

              <input
                value={form.title?.en || ""}
                onChange={(e) => handleTitleChange("en", e.target.value)}
                placeholder="e.g. Advanced Analytics"
                className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4 sm:py-3"
              />
            </div>

            {/* Arabic Title */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.arabicTitle || "Arabic Title"}
              </label>

              <input
                value={form.title?.ar || ""}
                onChange={(e) => handleTitleChange("ar", e.target.value)}
                dir="rtl"
                placeholder="مثال: التحليلات المتقدمة"
                className="w-full min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4 sm:py-3"
              />
            </div>
          </div>

          {/* Description Textareas */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {/* English Description */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.englishDescription || "English Description"}
              </label>

              <textarea
                value={form.description?.en || ""}
                onChange={(e) =>
                  handleDescriptionChange("en", e.target.value)
                }
                placeholder="Provide a short description..."
                rows={3}
                className="w-full min-w-0 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4 sm:py-3"
              />
            </div>

            {/* Arabic Description */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.arabicDescription || "Arabic Description"}
              </label>

              <textarea
                value={form.description?.ar || ""}
                onChange={(e) =>
                  handleDescriptionChange("ar", e.target.value)
                }
                dir="rtl"
                placeholder="اكتب وصفًا مختصرًا..."
                rows={3}
                className="w-full min-w-0 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4 sm:py-3"
              />
            </div>
          </div>

          {/* Image Upload Area */}
          <div className="min-w-0 space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {t?.featureModal?.featureImage || "Feature Image"}
            </label>

            {!form.image ? (
              <label className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 transition hover:border-indigo-500 hover:bg-slate-100/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500/50 dark:hover:bg-white/10 sm:h-36">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />

                <div className="flex flex-col items-center gap-2 p-3 text-center">
                  <div className="rounded-2xl bg-indigo-500/10 p-2.5 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                    <ImageIcon className="h-5 w-5" />
                  </div>

                  <p className="break-words text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t?.featureModal?.uploadPrompt ||
                      "Click or drag image to upload"}
                  </p>

                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    PNG, JPG, or WEBP (Max 5MB)
                  </p>
                </div>
              </label>
            ) : (
              <div className="group relative h-36 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-800 sm:h-44">
                <img
                  src={form.image}
                  alt="Feature Preview"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-100 backdrop-blur-xs transition sm:opacity-0 sm:group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={removeImage}
                    className="inline-flex max-w-[90%] items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-rose-500 active:scale-95"
                  >
                    <Trash2 size={14} />
                    <span className="break-words">
                      {t?.featureModal?.removeImage || "Remove Image"}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Category & Icon Grid */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {/* Category */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.category || "Category"}
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full min-w-0 cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 sm:px-4 sm:py-3"
              >
                <option value="Core">Core</option>
                <option value="Security">Security</option>
                <option value="Business">Business</option>
                <option value="Productivity">Productivity</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            {/* Selected Icon Preview */}
            <div className="min-w-0 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.icon || "Selected Icon"}
              </label>

              <div className="flex min-h-[46px] items-center gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 dark:border-indigo-500/30 dark:bg-indigo-500/10">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                  <SelectedIcon size={20} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
                    {selectedIcon.name}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {featureIcons.length} icons available
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Icon Picker */}
          <div className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Choose an Icon
              </label>

              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {filteredIcons.length} icons
              </span>
            </div>

            {/* Icon Search */}
            <div className="relative">
              <Search
                size={17}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                placeholder="Search icons by name or keyword..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pe-4 ps-10 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
              />
            </div>

            {/* Icons Grid */}
            <div className="grid max-h-64 grid-cols-4 gap-2 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/70 p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-6 md:grid-cols-8">
              {filteredIcons.map(({ name, icon: Icon }) => {
                const isSelected = form.icon === name;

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
                    <Icon size={22} strokeWidth={1.8} />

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
                <div className="col-span-full py-8 text-center">
                  <Search
                    size={24}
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

          {/* English Bullets */}
          <div className="min-w-0 space-y-3">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.englishHighlights ||
                  "English Feature Highlights"}
              </label>

              <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500">
                {form.bullets?.en?.length || 0} Items
              </span>
            </div>

            <div className="space-y-2.5">
              {(form.bullets?.en || []).map((bullet, index) => (
                <div key={index} className="flex min-w-0 gap-2">
                  <input
                    value={bullet}
                    onChange={(e) =>
                      handleBulletChange("en", index, e.target.value)
                    }
                    placeholder={`English Highlight #${index + 1}`}
                    className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4"
                  />

                  <button
                    type="button"
                    onClick={() => removeBullet("en", index)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100 hover:text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => addBullet("en")}
              className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400 sm:px-4"
            >
              <Plus size={14} className="shrink-0" />
              <span className="break-words">
                {t?.featureModal?.addEnglishBullet || "Add English Bullet"}
              </span>
            </button>
          </div>

          {/* Arabic Bullets */}
          <div className="min-w-0 space-y-3">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t?.featureModal?.arabicHighlights ||
                  "Arabic Feature Highlights"}
              </label>

              <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500">
                {form.bullets?.ar?.length || 0} Items
              </span>
            </div>

            <div className="space-y-2.5">
              {(form.bullets?.ar || []).map((bullet, index) => (
                <div key={index} className="flex min-w-0 gap-2">
                  <input
                    value={bullet}
                    onChange={(e) =>
                      handleBulletChange("ar", index, e.target.value)
                    }
                    dir="rtl"
                    placeholder={`نقطة تمييز بالعربية #${index + 1}`}
                    className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 dark:focus:bg-slate-900 sm:px-4"
                  />

                  <button
                    type="button"
                    onClick={() => removeBullet("ar", index)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100 hover:text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => addBullet("ar")}
              className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400 sm:px-4"
            >
              <Plus size={14} className="shrink-0" />
              <span className="break-words">
                {t?.featureModal?.addArabicBullet ||
                  "إضافة نقطة باللغة العربية"}
              </span>
            </button>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 sm:w-auto"
          >
            {t?.common?.cancel || "Cancel"}
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-95 sm:w-auto"
          >
            {feature
              ? t?.common?.saveChanges || "Save Changes"
              : t?.common?.create || "Create Feature"}
          </button>
        </div>
      </div>
    </div>
  );
}