import { useState } from "react";
import { X, Globe2, HelpCircle } from "lucide-react";
import useTheme from "../../../hooks/useTheme";

// دالة تهيئة البيانات الابتدائية
const getInitialFormData = (data) => ({
  id: data?.id || crypto.randomUUID(),
  question: {
    en: typeof data?.question === "object" ? data?.question?.en || "" : data?.question || "",
    ar: typeof data?.question === "object" ? data?.question?.ar || "" : "",
  },
  answer: {
    en: typeof data?.answer === "object" ? data?.answer?.en || "" : data?.answer || "",
    ar: typeof data?.answer === "object" ? data?.answer?.ar || "" : "",
  },
  enabled: data?.enabled !== false,
});

export default function FAQModal({ isOpen, onClose, onSave, initialData }) {
  const { t } = useTheme();

  // تمرير البيانات الابتدائية مباشرة للحالة بدون useEffect
  const [formData, setFormData] = useState(() => getInitialFormData(initialData));

  if (!isOpen) return null;

  const handleLocalizedChange = (field, lang, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [lang]: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#111827]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <HelpCircle size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {initialData
                ? t.faqManagement?.editQuestion || "Edit Question"
                : t.faqManagement?.addQuestion || "Add Question"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* English Fields */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/10 dark:bg-[#0f172a]">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/5">
                <Globe2 size={16} className="text-indigo-500" />
                <span className="font-semibold text-slate-900 dark:text-white">
                  English
                </span>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Question
                </label>
                <input
                  type="text"
                  required
                  value={formData.question.en}
                  onChange={(e) => handleLocalizedChange("question", "en", e.target.value)}
                  placeholder="e.g. How do I get started?"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Answer
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.answer.en}
                  onChange={(e) => handleLocalizedChange("answer", "en", e.target.value)}
                  placeholder="Detailed answer in English..."
                  className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
            </div>

            {/* Arabic Fields */}
            <div dir="rtl" className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/10 dark:bg-[#0f172a]">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/5">
                <Globe2 size={16} className="text-indigo-500" />
                <span className="font-semibold text-slate-900 dark:text-white">
                  العربية
                </span>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  السؤال
                </label>
                <input
                  type="text"
                  value={formData.question.ar}
                  onChange={(e) => handleLocalizedChange("question", "ar", e.target.value)}
                  placeholder="مثال: كيف يمكنني البدء؟"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  الإجابة
                </label>
                <textarea
                  rows={5}
                  value={formData.answer.ar}
                  onChange={(e) => handleLocalizedChange("answer", "ar", e.target.value)}
                  placeholder="الإجابة التفصيلية بالعربية..."
                  className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
            >
              {t.faqManagement?.cancel || "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500"
            >
              {t.faqManagement?.save || "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}