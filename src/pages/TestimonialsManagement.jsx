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
    <div className="w-full min-w-0 overflow-x-hidden text-slate-900 dark:text-white">
      <div className="space-y-5 sm:space-y-8">
        {/* Header */}
        <div className="flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold sm:text-3xl">
              {t.testimonialsManagement?.title || "Testimonials"}
            </h1>

            <p className="mt-2 break-words text-xs leading-6 text-slate-500 dark:text-slate-400 sm:text-sm">
              {t.testimonialsManagement?.subtitle ||
                "Manage customer reviews and feedback."}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:w-auto lg:flex lg:flex-wrap lg:items-center lg:gap-3">
            {resetTestimonials && (
              <button
                onClick={resetTestimonials}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#111827] dark:text-slate-300 lg:w-auto"
              >
                <RotateCcw size={16} className="shrink-0" />
                {t.testimonialsManagement?.reset || "Reset"}
              </button>
            )}

            <button
              onClick={handleOpenAdd}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 lg:w-auto"
            >
              <Plus size={18} className="shrink-0" />
              {t.testimonialsManagement?.addTestimonial || "Add Testimonial"}
            </button>

            {saveTestimonials && (
              <button
                onClick={saveTestimonials}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400 lg:w-auto"
              >
                <Save size={18} className="shrink-0" />
                {t.testimonialsManagement?.save || "Save Changes"}
              </button>
            )}
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {/* Total Reviews */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-[#111827] sm:p-6">
            <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
              <Users className="h-5 w-5 shrink-0 text-indigo-400" />
              <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                {t.testimonialsManagement?.totalReviews || "Total Reviews"}
              </span>
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              {testimonials.length}
            </h2>
          </div>

          {/* Average Rating */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-[#111827] sm:p-6">
            <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
              <Star className="h-5 w-5 shrink-0 text-yellow-400" />
              <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                {t.testimonialsManagement?.avgRating || "Average Rating"}
              </span>
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              {avgRating}{" "}
              <span className="text-base text-slate-500 sm:text-lg">/ 5.0</span>
            </h2>
          </div>

          {/* Active Testimonials */}
          <div className="col-span-2 min-w-0 rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-[#111827] sm:p-6 lg:col-span-1">
            <div className="mb-3 flex min-w-0 items-center gap-2 sm:mb-4 sm:gap-3">
              <MessageSquareQuote className="h-5 w-5 shrink-0 text-emerald-400" />
              <span className="min-w-0 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                {t.testimonialsManagement?.activeStatus || "Active Testimonials"}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-emerald-400 sm:text-3xl">
              {activeCount}
            </h2>
          </div>
        </div>

        {/* Testimonials Grid */}
        {testimonials.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="min-w-0">
                <TestimonialCard
                  testimonial={testimonial}
                  onEdit={handleOpenEdit}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center dark:border-white/10 dark:bg-[#111827]/50 sm:rounded-3xl sm:p-12">
            <MessageSquareQuote
              size={40}
              className="mb-3 text-slate-400 sm:h-12 sm:w-12"
            />

            <p className="max-w-sm break-words text-sm leading-6 text-slate-500 dark:text-slate-400">
              {t.testimonialsManagement?.noTestimonials ||
                "No testimonials added yet."}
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