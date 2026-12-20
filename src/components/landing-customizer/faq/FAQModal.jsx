import { useState } from "react";
import { X, Globe2, HelpCircle } from "lucide-react";

import useTheme from "../../../hooks/useTheme";

// Normalize localized values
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

// Create initial form data
const getInitialFormData = (data) => ({
  id: data?.id || crypto.randomUUID(),
  question: normalizeLocalized(data?.question),
  answer: normalizeLocalized(data?.answer),
  enabled: data?.enabled !== false,
});

export default function FAQModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}) {
  if (!isOpen) return null;

  return (
    <FAQModalForm
      key={initialData?.id || "new-faq"}
      onClose={onClose}
      onSave={onSave}
      initialData={initialData}
    />
  );
}

function FAQModalForm({ onClose, onSave, initialData }) {
  const { t } = useTheme();

  const [formData, setFormData] = useState(() =>
    getInitialFormData(initialData)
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

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-2 backdrop-blur-sm animate-in fade-in duration-200 sm:p-4">
      <div className="my-auto max-h-[96dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:max-h-[90vh] sm:rounded-3xl sm:p-6 dark:border-white/10 dark:bg-[#111827]">
        {/* Header */}
        <div className="sticky top-0 z-10 -mx-4 -mt-4 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:-mx-6 sm:-mt-6 sm:px-6 sm:py-4 dark:border-white/10 dark:bg-[#111827]">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 sm:h-10 sm:w-10 dark:bg-indigo-500/10 dark:text-indigo-400">
              <HelpCircle size={20} />
            </div>

            <h2 className="break-words text-base font-bold text-slate-900 sm:text-xl dark:text-white">
              {initialData
                ? t.faqManagement?.editQuestion || "Edit Question"
                : t.faqManagement?.addQuestion || "Add Question"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-5 sm:mt-6 sm:space-y-6"
        >
          <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-2">
            {/* English Fields */}
            <div className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4 dark:border-white/10 dark:bg-[#0f172a]">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/5">
                <Globe2 size={16} className="shrink-0 text-indigo-500" />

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
                  onChange={(e) =>
                    handleLocalizedChange(
                      "question",
                      "en",
                      e.target.value
                    )
                  }
                  placeholder="e.g. How do I get started?"
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 sm:px-4 dark:border-white/10 dark:bg-[#111827] dark:text-white"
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
                  onChange={(e) =>
                    handleLocalizedChange(
                      "answer",
                      "en",
                      e.target.value
                    )
                  }
                  placeholder="Detailed answer in English..."
                  className="mt-1 w-full min-w-0 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 sm:px-4 dark:border-white/10 dark:bg-[#111827] dark:text-white"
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
                  onChange={(e) =>
                    handleLocalizedChange(
                      "question",
                      "ar",
                      e.target.value
                    )
                  }
                  placeholder="مثال: كيف يمكنني البدء؟"
                  className="mt-1 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 sm:px-4 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  الإجابة
                </label>

                <textarea
                  rows={5}
                  value={formData.answer.ar}
                  onChange={(e) =>
                    handleLocalizedChange(
                      "answer",
                      "ar",
                      e.target.value
                    )
                  }
                  placeholder="الإجابة التفصيلية بالعربية..."
                  className="mt-1 w-full min-w-0 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 sm:px-4 dark:border-white/10 dark:bg-[#111827] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
            >
              {t.faqManagement?.cancel || "Cancel"}
            </button>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 sm:w-auto"
            >
              {t.faqManagement?.save || "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}