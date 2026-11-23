import { useState } from "react";
import {
  MessageSquareQuote,
  Star,
  Users,
  Plus,
  Save,
  RotateCcw,
} from "lucide-react";

import useTestimonials from "../hooks/useTestimonials";
import TestimonialCard from "../components/landing-customizer/testimonials/TestimonialCard";
import TestimonialModal from "../components/landing-customizer/testimonials/TestimonialModal";
import useTheme from "../hooks/useTheme";

export default function TestimonialsManagement() {
  const { t } = useTheme();

  const {
    testimonials,
    createTestimonial,
    updateTestimonial,
    saveTestimonials,
    resetTestimonials,
  } = useTestimonials();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const handleOpenAdd = () => {
    setSelectedTestimonial(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setSelectedTestimonial(item);
    setIsModalOpen(true);
  };

  const handleSaveModal = (data) => {
    if (selectedTestimonial) {
      updateTestimonial(data.id, data);
    } else {
      createTestimonial(data);
    }
  };

  const activeCount = testimonials.filter((item) => item.enabled).length;
  const avgRating =
    testimonials.length > 0
      ? (
          testimonials.reduce(
            (acc, curr) => acc + (Number(curr.rating) || 0),
            0
          ) / testimonials.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className=" text-slate-900 dark:text-white">

      <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t.testimonialsManagement?.title || "Testimonials"}
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            {t.testimonialsManagement?.subtitle || "Manage customer reviews and feedback."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {resetTestimonials && (
            <button
              onClick={resetTestimonials}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300"
            >
              <RotateCcw size={16} />
              {t.testimonialsManagement?.reset || "Reset"}
            </button>
          )}

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
          >
            <Plus size={18} />
            {t.testimonialsManagement?.addTestimonial || "Add Testimonial"}
          </button>

          {saveTestimonials && (
            <button
              onClick={saveTestimonials}
              className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Save size={18} />
              {t.testimonialsManagement?.save || "Save Changes"}
            </button>
          )}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <Users className="text-indigo-400" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.testimonialsManagement?.totalReviews || "Total Reviews"}
            </span>
          </div>
          <h2 className="text-3xl font-bold">{testimonials.length}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <Star className="text-yellow-400" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.testimonialsManagement?.avgRating || "Average Rating"}
            </span>
          </div>
          <h2 className="text-3xl font-bold">
            {avgRating} <span className="text-lg text-slate-500">/ 5.0</span>
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <MessageSquareQuote className="text-emerald-400" />
            <span className="text-slate-500 dark:text-slate-400">
              {t.testimonialsManagement?.activeStatus || "Active Testimonials"}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-emerald-400">{activeCount}</h2>
        </div>
      </div>

      {/* Testimonials Grid View */}
      {testimonials.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              onEdit={handleOpenEdit}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center dark:border-white/10 dark:bg-[#111827]/50">
          <MessageSquareQuote size={48} className="mb-3 text-slate-400" />
          <p className="text-slate-500 dark:text-slate-400">
            {t.testimonialsManagement?.noTestimonials || "No testimonials added yet."}
          </p>
        </div>
      )}
</div>
      {/* Create / Edit Modal */}
      <TestimonialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveModal}
        initialData={selectedTestimonial}
      />
    </div>
  );
}