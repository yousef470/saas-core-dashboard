import { useState } from "react";
import { Plus, RotateCcw, HelpCircle, CheckCircle2, EyeOff, Save } from "lucide-react";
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
  setSelectedFAQ(null); // إعادة تعيين بعد الحفظ
};

const handleCloseModal = () => {
  setIsModalOpen(false);
  setSelectedFAQ(null); // مسح العنصر المحدد عند إغلاق المودال
};

  const activeCount = faq.filter((item) => item.enabled !== false).length;
  const hiddenCount = faq.length - activeCount;

  return (
    <div className=" text-slate-900 dark:text-white">

      <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t.faqManagement?.title || "FAQ Management"}
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            {t.faqManagement?.subtitle || "Manage frequently asked questions and answers."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {resetFAQ && (
            <button
              onClick={resetFAQ}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
            >
              <RotateCcw size={16} />
              {t.faqManagement?.restore || "Restore Default"}
            </button>
          )}

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            <Plus size={18} />
            {t.faqManagement?.addQuestion || "Add Question"}
          </button>

          {saveFAQ && (
            <button
              onClick={saveFAQ}
              className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Save size={18} />
              {t.faqManagement?.save || "Save Changes"}
            </button>
          )}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <HelpCircle className="text-indigo-500" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.faqManagement?.totalQuestions || "Total Questions"}
            </span>
          </div>
          <h2 className="text-3xl font-bold">{faq.length}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.faqManagement?.activeQuestions || "Active"}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-emerald-500">{activeCount}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <EyeOff className="text-slate-400" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.faqManagement?.hiddenQuestions || "Hidden"}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-slate-400">{hiddenCount}</h2>
        </div>
      </div>

      {/* FAQ Grid */}
      {faq.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faq.map((item) => (
            <FAQCard key={item.id} faq={item} onEdit={handleOpenEdit} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center dark:border-white/10 dark:bg-[#111827]/50">
          <HelpCircle size={48} className="mb-3 text-slate-400" />
          <p className="text-slate-500 dark:text-slate-400">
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