import { useState, } from "react";
import useShowcase from "../../../hooks/useShowcase";
import useTheme from "../../../hooks/useTheme";
import { X, Upload, Image as ImageIcon, Link2, ListPlus, Plus } from "lucide-react";

export default function ShowcaseModal({ isOpen, onClose, initialData = null }) {
  const { createPage, updatePage } = useShowcase();
  const { t } = useTheme();

  const isEditing = Boolean(initialData);

  const [formData, setFormData] = useState({
    slug: "",
    title: { en: "", ar: "" },
    description: { en: "", ar: "" },
    bullets: { en: [""], ar: [""] },
    image: null,
    enabled: true,
  });


  if (!isOpen) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const updateBullet = (lang, index, val) => {
    const updated = [...formData.bullets[lang]];
    updated[index] = val;
    setFormData((prev) => ({
      ...prev,
      bullets: { ...prev.bullets, [lang]: updated },
    }));
  };

  const addBullet = (lang) => {
    setFormData((prev) => ({
      ...prev,
      bullets: { ...prev.bullets, [lang]: [...prev.bullets[lang], ""] },
    }));
  };

  const removeBullet = (lang, index) => {
    const updated = formData.bullets[lang].filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      bullets: { ...prev.bullets, [lang]: updated.length ? updated : [""] },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updatePage(initialData.id, formData);
    } else {
      createPage({
        id: crypto.randomUUID(),
        ...formData,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-white/10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isEditing
              ? t?.showcaseManagement?.modalEditTitle || "Edit Showcase Item"
              : t?.showcaseManagement?.modalAddTitle || "Add Showcase Item"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Title & Description Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* English Inputs */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/10">
                <span>🇺🇸</span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                  English Details
                </h3>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                  {t?.showcaseManagement?.titleLabel || "Title"}
                </label>
                <input
                  type="text"
                  value={formData.title.en}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      title: { ...prev.title, en: e.target.value },
                    }))
                  }
                  placeholder="e.g. Analytics Dashboard"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                  {t?.showcaseManagement?.description || "Description"}
                </label>
                <textarea
                  rows={3}
                  value={formData.description.en}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: { ...prev.description, en: e.target.value },
                    }))
                  }
                  placeholder="Describe this showcase page..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Arabic Inputs */}
            <div dir="rtl" className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/10">
                <span>🇪🇬</span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                  التفاصيل بالعربية
                </h3>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                  {t?.showcaseManagement?.titleLabel || "العنوان"}
                </label>
                <input
                  type="text"
                  value={formData.title.ar}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      title: { ...prev.title, ar: e.target.value },
                    }))
                  }
                  placeholder="مثال: لوحة تحكم التحليلات"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                  {t?.showcaseManagement?.description || "الوصف"}
                </label>
                <textarea
                  rows={3}
                  value={formData.description.ar}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: { ...prev.description, ar: e.target.value },
                    }))
                  }
                  placeholder="اكتب وصف صفحة العرض..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Slug & Image Upload */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-6">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <Link2 size={14} />
                <span>{t?.showcaseManagement?.slug || "Slug / URL Identifier"}</span>
              </label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, slug: e.target.value }))
                }
                placeholder="analytics-dashboard"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>

            <div className="space-y-2 lg:col-span-6">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <ImageIcon size={14} />
                <span>{t?.showcaseManagement?.image || "Showcase Image"}</span>
              </label>
              <div className="relative h-28">
                <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 hover:border-indigo-500 dark:border-white/10 dark:bg-white/5">
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Upload size={16} />
                      <span>{t?.showcaseManagement?.uploadImage || "Click to upload image"}</span>
                    </div>
                  )}
                </label>
              </div>
            </div>
          </div>

          {/* Bullet Points */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ListPlus size={16} className="text-indigo-500" />
              <span>{t?.showcaseManagement?.bullets || "Highlights & Key Features"}</span>
            </h3>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* English Bullets */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400">English Highlights</h4>
                {formData.bullets.en.map((bullet, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => updateBullet("en", idx, e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-white/10 dark:bg-slate-900 dark:text-white"
                      placeholder="Feature bullet..."
                    />
                    <button
                      type="button"
                      onClick={() => removeBullet("en", idx)}
                      className="rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addBullet("en")}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400"
                >
                  <Plus size={14} /> {t?.showcaseManagement?.addBullet || "Add Bullet"}
                </button>
              </div>

              {/* Arabic Bullets */}
              <div dir="rtl" className="space-y-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400">النقاط الرئيسية بالعربية</h4>
                {formData.bullets.ar.map((bullet, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => updateBullet("ar", idx, e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-white/10 dark:bg-slate-900 dark:text-white"
                      placeholder="الميزة..."
                    />
                    <button
                      type="button"
                      onClick={() => removeBullet("ar", idx)}
                      className="rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addBullet("ar")}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400"
                >
                  <Plus size={14} /> {t?.showcaseManagement?.addBullet || "إضافة نقطة"}
                </button>
              </div>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
            >
              {t?.showcaseManagement?.cancel || "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-500"
            >
              {t?.showcaseManagement?.save || "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}