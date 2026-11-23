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
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-[#111827]">
      <div className="space-y-4">
        {/* Header Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0f172a]">
              {testimonial.avatar ? (
                <img src={testimonial.avatar} alt={name} className="h-full w-full object-cover" />
              ) : (
                <User size={20} className="text-slate-400" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                {name || t.testimonialsManagement?.newTestimonial || "New Testimonial"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{role || "—"}</p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-slate-100 px-2.5 py-1 text-xs dark:bg-white/5">
            <span className={testimonial.enabled !== false ? "text-emerald-500" : "text-slate-400"}>
              {testimonial.enabled !== false ? t.testimonialsManagement?.active || "Active" : t.testimonialsManagement?.hidden || "Hidden"}
            </span>
            <input
              type="checkbox"
              checked={testimonial.enabled !== false}
              onChange={(e) => updateTestimonial(testimonial.id, { enabled: e.target.checked })}
              className="accent-indigo-600"
            />
          </label>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              className={star <= (Number(testimonial.rating) || 5) ? "fill-yellow-400 text-yellow-400" : "text-slate-200 dark:text-slate-700"}
            />
          ))}
        </div>

        {/* Quote */}
        <p className="line-clamp-3 text-sm italic text-slate-600 dark:text-slate-300">
          "{quote || "No content provided."}"
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-100 pt-4 dark:border-white/5">
        <button
          onClick={() => onEdit(testimonial)}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#0f172a] dark:text-slate-300"
        >
          <Edit3 size={14} />
          <span>{t.testimonialsManagement?.edit || "Edit"}</span>
        </button>
        <button
          onClick={() => deleteTestimonial(testimonial.id)}
          className="flex items-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-500 hover:text-white"
        >
          <Trash2 size={14} />
          <span>{t.testimonialsManagement?.delete || "Delete"}</span>
        </button>
      </div>
    </div>
  );
}