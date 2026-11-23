import useFeatures from "../../../hooks/useFeatures";
import useTheme from "../../../hooks/useTheme";
import { X, Plus, Trash2, Image as ImageIcon } from "lucide-react";

export default function AddFeatureModal({
  open,
  onClose,
  feature,
  form,
  setForm,
}) {
  const { createFeature, updateFeature } = useFeatures();
  const { t } = useTheme();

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

  // Field updates for non-localized state (category, icon)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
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

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 dark:bg-black/80">
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-white border border-slate-200 shadow-2xl text-slate-900 dark:bg-slate-900 dark:border-white/10 dark:text-slate-100 overflow-hidden transition-all">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 dark:border-white/10">
          <div>
            <h2 className="text-xl font-bold tracking-wide text-slate-900 dark:text-white">
              {feature
                ? (t?.featureModal?.editTitle || "Edit Feature")
                : (t?.featureModal?.createTitle || "Create New Feature")}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {feature
                ? (t?.featureModal?.editSubtitle || "Update your feature details below")
                : (t?.featureModal?.createSubtitle || "Fill in the form to publish a new feature")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition dark:bg-white/10 dark:text-slate-400 dark:hover:bg-white/20 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          
          {/* Title Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.englishTitle || "English Title"} <span className="text-indigo-500">*</span>
              </label>
              <input
                value={form.title?.en || ""}
                onChange={(e) => handleTitleChange("en", e.target.value)}
                placeholder="e.g. Advanced Analytics"
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.arabicTitle || "Arabic Title"}
              </label>
              <input
                value={form.title?.ar || ""}
                onChange={(e) => handleTitleChange("ar", e.target.value)}
                dir="rtl"
                placeholder="مثال: التحليلات المتقدمة"
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Description Textareas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.englishDescription || "English Description"}
              </label>
              <textarea
                value={form.description?.en || ""}
                onChange={(e) => handleDescriptionChange("en", e.target.value)}
                placeholder="Provide a short description..."
                rows={3}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition resize-none dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.arabicDescription || "Arabic Description"}
              </label>
              <textarea
                value={form.description?.ar || ""}
                onChange={(e) => handleDescriptionChange("ar", e.target.value)}
                dir="rtl"
                placeholder="اكتب وصفًا مختصرًا..."
                rows={3}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition resize-none dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Image Upload Area */}
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
              {t?.featureModal?.featureImage || "Feature Image"}
            </label>

            {!form.image ? (
              <label className="flex flex-col h-36 cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 transition hover:border-indigo-500 hover:bg-slate-100/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-indigo-500/50 dark:hover:bg-white/10">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <div className="flex flex-col items-center gap-2 text-center p-4">
                  <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t?.featureModal?.uploadPrompt || "Click or drag image to upload"}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    PNG, JPG, or WEBP (Max 5MB)
                  </p>
                </div>
              </label>
            ) : (
              <div className="relative group overflow-hidden rounded-2xl border border-slate-200 h-44 bg-slate-100 dark:border-white/10 dark:bg-slate-800">
                <img
                  src={form.image}
                  alt="Feature Preview"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center backdrop-blur-xs">
                  <button
                    type="button"
                    onClick={removeImage}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold shadow-lg hover:bg-rose-500 transition active:scale-95"
                  >
                    <Trash2 size={14} />
                    <span>{t?.featureModal?.removeImage || "Remove Image"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Category & Icon Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.category || "Category"}
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full cursor-pointer rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-slate-800 dark:border-white/10 dark:text-white dark:focus:border-indigo-500"
              >
                <option value="Core">Core</option>
                <option value="Security">Security</option>
                <option value="Business">Business</option>
                <option value="Productivity">Productivity</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.icon || "Icon"}
              </label>
              <select
                name="icon"
                value={form.icon}
                onChange={handleChange}
                className="w-full cursor-pointer rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-slate-800 dark:border-white/10 dark:text-white dark:focus:border-indigo-500"
              >
                <option value="LayoutDashboard">Dashboard</option>
                <option value="BarChart3">Analytics</option>
                <option value="Users">Users</option>
                <option value="CreditCard">Billing</option>
                <option value="Package">Products</option>
                <option value="ShoppingCart">Orders</option>
                <option value="Bell">Notifications</option>
                <option value="Shield">Security</option>
                <option value="Settings">Settings</option>
                <option value="Calendar">Calendar</option>
                <option value="MessageCircle">Chat</option>
                <option value="KanbanSquare">Kanban</option>
              </select>
            </div>
          </div>

          {/* English Bullets */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.englishHighlights || "English Feature Highlights"}
              </label>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {form.bullets?.en?.length || 0} Items
              </span>
            </div>

            <div className="space-y-2.5">
              {(form.bullets?.en || []).map((bullet, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    value={bullet}
                    onChange={(e) =>
                      handleBulletChange("en", index, e.target.value)
                    }
                    placeholder={`English Highlight #${index + 1}`}
                    className="flex-1 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeBullet("en", index)}
                    className="px-3 rounded-2xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => addBullet("en")}
              className="mt-1 inline-flex items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            >
              <Plus size={14} />
              <span>{t?.featureModal?.addEnglishBullet || "Add English Bullet"}</span>
            </button>
          </div>

          {/* Arabic Bullets */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                {t?.featureModal?.arabicHighlights || "Arabic Feature Highlights"}
              </label>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {form.bullets?.ar?.length || 0} Items
              </span>
            </div>

            <div className="space-y-2.5">
              {(form.bullets?.ar || []).map((bullet, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    value={bullet}
                    onChange={(e) =>
                      handleBulletChange("ar", index, e.target.value)
                    }
                    dir="rtl"
                    placeholder={`نقطة تمييز بالعربية #${index + 1}`}
                    className="flex-1 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/15 transition dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900 dark:focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeBullet("ar", index)}
                    className="px-3 rounded-2xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => addBullet("ar")}
              className="mt-1 inline-flex items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            >
              <Plus size={14} />
              <span>{t?.featureModal?.addArabicBullet || "إضافة نقطة باللغة العربية"}</span>
            </button>
          </div>

        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-white/10 dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 transition dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            {t?.common?.cancel || "Cancel"}
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 active:scale-95 transition"
          >
            {feature
              ? (t?.common?.saveChanges || "Save Changes")
              : (t?.common?.create || "Create Feature")}
          </button>
        </div>

      </div>
    </div>
  );
}