import { useState } from "react";
import {
  Plus,
  RotateCcw,
  HelpCircle,
  CheckCircle2,
  EyeOff,
  Save,
} from "lucide-react";

import useFAQ from "../hooks/useFAQ";
import useTheme from "../hooks/useTheme";

import FAQCard from "../components/landing-customizer/faq/FAQCard";
import FAQModal from "../components/landing-customizer/faq/FAQModal";

export default function FAQManagement() {
  const { faq, createFAQ, updateFAQ, resetFAQ, saveFAQ } = useFAQ();
  const { t } = useTheme();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFAQ, setSelectedFAQ] = useState(null);

  const handleOpenAdd = () => {
    setSelectedFAQ(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setSelectedFAQ(item);
    setIsModalOpen(true);
  };

  const handleSaveModal = (data) => {
    if (selectedFAQ) {
      updateFAQ(data.id, data);
    } else {
      createFAQ(data);
    }

    setSelectedFAQ(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFAQ(null);
  };

  const activeCount = faq.filter(
    (item) => item.enabled !== false
  ).length;

  const hiddenCount = faq.length - activeCount;

  return (
    <div className="min-w-0 text-slate-900 dark:text-white">
      <div className="space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold sm:text-3xl">
              {t.faqManagement?.title || "FAQ Management"}
            </h1>

            <p className="mt-2 max-w-2xl break-words text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
              {t.faqManagement?.subtitle ||
                "Manage frequently asked questions and answers."}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center xl:w-auto">
            {resetFAQ && (
              <button
                type="button"
                onClick={resetFAQ}
                className="flex min-w-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:px-4 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
              >
                <RotateCcw size={16} className="shrink-0" />
                <span>
                  {t.faqManagement?.restore || "Restore Default"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenAdd}
              className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 sm:px-5"
            >
              <Plus size={18} className="shrink-0" />
              <span>
                {t.faqManagement?.addQuestion || "Add Question"}
              </span>
            </button>

            {saveFAQ && (
              <button
                type="button"
                onClick={saveFAQ}
                className="flex min-w-0 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 sm:px-5 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400"
              >
                <Save size={18} className="shrink-0" />
                <span>
                  {t.faqManagement?.save || "Save Changes"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-6 dark:border-white/10 dark:bg-[#111827]">
            <div className="mb-3 flex min-w-0 flex-col gap-2 sm:mb-4 sm:flex-row sm:items-center sm:gap-3">
              <HelpCircle size={20} className="shrink-0 text-indigo-500" />
              <span className="break-words text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                {t.faqManagement?.totalQuestions || "Total Questions"}
              </span>
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              {faq.length}
            </h2>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-6 dark:border-white/10 dark:bg-[#111827]">
            <div className="mb-3 flex min-w-0 flex-col gap-2 sm:mb-4 sm:flex-row sm:items-center sm:gap-3">
              <CheckCircle2
                size={20}
                className="shrink-0 text-emerald-500"
              />
              <span className="break-words text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                {t.faqManagement?.activeQuestions || "Active"}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-emerald-500 sm:text-3xl">
              {activeCount}
            </h2>
          </div>

          <div className="col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:col-span-1 sm:p-6 dark:border-white/10 dark:bg-[#111827]">
            <div className="mb-3 flex min-w-0 flex-row items-center gap-2 sm:mb-4 sm:gap-3">
              <EyeOff size={20} className="shrink-0 text-slate-400" />
              <span className="break-words text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                {t.faqManagement?.hiddenQuestions || "Hidden"}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-slate-400 sm:text-3xl">
              {hiddenCount}
            </h2>
          </div>
        </div>

        {/* FAQ Grid */}
        {faq.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {faq.map((item) => (
              <FAQCard
                key={item.id}
                faq={item}
                onEdit={handleOpenEdit}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center sm:rounded-3xl sm:p-12 dark:border-white/10 dark:bg-[#111827]/50">
            <HelpCircle
              size={40}
              className="mb-3 text-slate-400 sm:h-12 sm:w-12"
            />

            <p className="break-words text-sm text-slate-500 sm:text-base dark:text-slate-400">
              {t.faqManagement?.noQuestions || "No FAQ entries found."}
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      <FAQModal
        key={selectedFAQ ? selectedFAQ.id : "new-faq"}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveModal}
        initialData={selectedFAQ}
      />
    </div>
  );
}