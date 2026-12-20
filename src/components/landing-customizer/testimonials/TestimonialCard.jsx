import { Star, Trash2, Edit3, User } from "lucide-react";
import useTestimonials from "../../../hooks/useTestimonials";
import useTheme from "../../../hooks/useTheme";

export default function TestimonialCard({ testimonial, onEdit }) {
  const { t } = useTheme();
  const { updateTestimonial, deleteTestimonial } = useTestimonials();

  const getLocalized = (val) => {
    if (typeof val === "object" && val !== null) {
      return val.en || val.ar || "";
    }

    return val || "";
  };

  const name = getLocalized(testimonial.name);
  const role = getLocalized(testimonial.role);
  const quote = getLocalized(testimonial.quote);

  return (
    <div className="flex min-w-0 h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-[#111827] sm:rounded-3xl sm:p-6">
      <div className="min-w-0 space-y-4">
        {/* Header Row */}
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0f172a] sm:h-12 sm:w-12">
              {testimonial.avatar ? (
                <img
                  src={testimonial.avatar}
                  alt={name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={20} className="text-slate-400" />
              )}
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {name ||
                  t.testimonialsManagement?.newTestimonial ||
                  "New Testimonial"}
              </h3>

              <p className="mt-1 break-words text-xs text-slate-500 dark:text-slate-400">
                {role || "—"}
              </p>
            </div>
          </div>

          <label className="flex w-fit max-w-full shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-slate-100 px-2.5 py-2 text-xs dark:bg-white/5">
            <span
              className={
                testimonial.enabled !== false
                  ? "text-emerald-500"
                  : "text-slate-400"
              }
            >
              {testimonial.enabled !== false
                ? t.testimonialsManagement?.active || "Active"
                : t.testimonialsManagement?.hidden || "Hidden"}
            </span>

            <input
              type="checkbox"
              checked={testimonial.enabled !== false}
              onChange={(e) =>
                updateTestimonial(testimonial.id, {
                  enabled: e.target.checked,
                })
              }
              className="h-4 w-4 shrink-0 accent-indigo-600"
            />
          </label>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              className={
                star <= (Number(testimonial.rating) || 5)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-slate-200 dark:text-slate-700"
              }
            />
          ))}
        </div>

        {/* Quote */}
        <p className="line-clamp-3 break-words text-sm leading-6 italic text-slate-600 dark:text-slate-300">
          "{quote || "No content provided."}"
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 dark:border-white/5 sm:mt-6 sm:flex-row sm:items-center sm:justify-end">
        <button
          onClick={() => onEdit(testimonial)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#0f172a] dark:text-slate-300 sm:w-auto sm:py-1.5"
        >
          <Edit3 size={14} />
          <span>{t.testimonialsManagement?.edit || "Edit"}</span>
        </button>

        <button
          onClick={() => deleteTestimonial(testimonial.id)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-500 hover:text-white sm:w-auto sm:py-1.5"
        >
          <Trash2 size={14} />
          <span>{t.testimonialsManagement?.delete || "Delete"}</span>
        </button>
      </div>
    </div>
  );
}