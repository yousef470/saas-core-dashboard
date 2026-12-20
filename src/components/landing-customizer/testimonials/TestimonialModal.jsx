import { useState } from "react";
import { X, Globe2, Upload, User, Star } from "lucide-react";
import useTheme from "../../../hooks/useTheme";

const normalizeLocalized = (value) => {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return {
      en: value.en || "",
      ar: value.ar || "",
    };
  }

  return {
    en: typeof value === "string" ? value : "",
    ar: "",
  };
};

const createEmptyForm = () => ({
  id: crypto.randomUUID(),
  name: { en: "", ar: "" },
  role: { en: "", ar: "" },
  quote: { en: "", ar: "" },
  rating: 5,
  avatar: null,
  enabled: true,
});

const createInitialForm = (initialData) => {
  if (!initialData) return createEmptyForm();

  return {
    ...createEmptyForm(),
    ...initialData,
    name: normalizeLocalized(initialData.name),
    role: normalizeLocalized(initialData.role),
    quote: normalizeLocalized(initialData.quote),
    rating: Number(initialData.rating) || 5,
    enabled: initialData.enabled !== false,
  };
};

export default function TestimonialModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}) {
  if (!isOpen) return null;

  return (
    <TestimonialModalForm
      key={initialData?.id || "new-testimonial"}
      onClose={onClose}
      onSave={onSave}
      initialData={initialData}
    />
  );
}

function TestimonialModalForm({ onClose, onSave, initialData }) {
  const { t } = useTheme();

  const [formData, setFormData] = useState(() =>
    createInitialForm(initialData)
  );

  const handleLocalizedChange = (field, lang, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [lang]: value,
      },
    }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        avatar: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="my-auto max-h-[94vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xl dark:border-white/10 dark:bg-[#111827]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {initialData
              ? t.testimonialsManagement?.editTestimonial ||
                "Edit Testimonial"
              : t.testimonialsManagement?.addTestimonial ||
                "Add Testimonial"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 space-y-5 sm:space-y-6">
          {/* Multilingual Fields */}
          <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-2">
            {/* English Fields */}
            <div className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-white/10 dark:bg-[#0f172a]">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/5">
                <Globe2 size={16} className="shrink-0 text-indigo-500" />
                <span className="font-semibold text-slate-900 dark:text-white">
                  {t.testimonialsManagement?.english || "English"}
                </span>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.clientName || "Client Name"}
                </label>

                <input
                  type="text"
                  required
                  value={formData.name.en}
                  onChange={(e) =>
                    handleLocalizedChange("name", "en", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.name ||
                    "e.g. Sarah Jenkins"
                  }
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.role || "Role / Title"}
                </label>

                <input
                  type="text"
                  value={formData.role.en}
                  onChange={(e) =>
                    handleLocalizedChange("role", "en", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.role ||
                    "e.g. CTO"
                  }
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.testimonial || "Testimonial"}
                </label>

                <textarea
                  rows={3}
                  required
                  value={formData.quote.en}
                  onChange={(e) =>
                    handleLocalizedChange("quote", "en", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.quote ||
                    "Write the quote..."
                  }
                  className="mt-1 w-full min-w-0 resize-none rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
            </div>

            {/* Arabic Fields */}
            <div
              dir="rtl"
              className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-white/10 dark:bg-[#0f172a]"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/5">
                <Globe2 size={16} className="shrink-0 text-indigo-500" />
                <span className="font-semibold text-slate-900 dark:text-white">
                  {t.testimonialsManagement?.arabic || "المحتوى بالعربية"}
                </span>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.clientName || "اسم العميل"}
                </label>

                <input
                  type="text"
                  value={formData.name.ar}
                  onChange={(e) =>
                    handleLocalizedChange("name", "ar", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.arabicName ||
                    "مثال: سارة أحمد"
                  }
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.role || "المسمى الوظيفي"}
                </label>

                <input
                  type="text"
                  value={formData.role.ar}
                  onChange={(e) =>
                    handleLocalizedChange("role", "ar", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.arabicRole ||
                    "مثال: مديرة التقنية"
                  }
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.testimonialsManagement?.testimonial || "نص الرأي"}
                </label>

                <textarea
                  rows={3}
                  value={formData.quote.ar}
                  onChange={(e) =>
                    handleLocalizedChange("quote", "ar", e.target.value)
                  }
                  placeholder={
                    t.testimonialsManagement?.placeholders?.arabicQuote ||
                    "اكتب نص الرأي..."
                  }
                  className="mt-1 w-full min-w-0 resize-none rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="grid gap-5 sm:grid-cols-2 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-white/10 dark:bg-[#0f172a]">
            {/* Avatar */}
            <div className="min-w-0">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.testimonialsManagement?.avatar || "Client Photo"}
              </label>

              <div className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111827]">
                  {formData.avatar ? (
                    <img
                      src={formData.avatar}
                      alt="Avatar"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User size={24} className="text-slate-400" />
                  )}
                </div>

                <label className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300">
                  <Upload size={14} />
                  <span>
                    {t.testimonialsManagement?.uploadAvatar || "Upload Image"}
                  </span>
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleAvatarUpload}
                  />
                </label>
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.testimonialsManagement?.rating || "Rating"}
              </label>

              <div className="mt-3 flex flex-wrap items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        rating: star,
                      }))
                    }
                    className="p-1 transition hover:scale-110"
                  >
                    <Star
                      size={22}
                      className={
                        star <= formData.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-300 dark:text-slate-600"
                      }
                    />
                  </button>
                ))}

                <span className="ml-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {formData.rating}.0
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
            >
              {t.testimonialsManagement?.cancel || "Cancel"}
            </button>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500"
            >
              {t.testimonialsManagement?.save || "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}