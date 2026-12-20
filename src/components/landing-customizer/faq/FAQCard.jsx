import { Edit3, Trash2, HelpCircle } from "lucide-react";

import useFAQ from "../../../hooks/useFAQ";
import useTheme from "../../../hooks/useTheme";

export default function FAQCard({ faq, onEdit }) {
  const { t } = useTheme();
  const { updateFAQ, deleteFAQ } = useFAQ();

  const getLocalized = (val) => {
    if (typeof val === "object" && val !== null) {
      return val.en || val.ar || "";
    }

    return val || "";
  };

  const question = getLocalized(faq.question);
  const answer = getLocalized(faq.answer);

  return (
    <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6 dark:border-white/10 dark:bg-[#111827]">
      <div className="min-w-0 space-y-4">
        {/* Header */}
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <HelpCircle size={18} />
            </div>

            <h3 className="min-w-0 break-words text-sm font-bold leading-relaxed text-slate-900 sm:text-base dark:text-white">
              {question ||
                t.faqManagement?.newQuestion ||
                "New Question"}
            </h3>
          </div>

          <label className="flex w-fit max-w-full shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs dark:bg-white/5">
            <span
              className={
                faq.enabled !== false
                  ? "text-emerald-500"
                  : "text-slate-400"
              }
            >
              {faq.enabled !== false
                ? t.faqManagement?.active || "Active"
                : t.faqManagement?.hidden || "Hidden"}
            </span>

            <input
              type="checkbox"
              checked={faq.enabled !== false}
              onChange={(e) =>
                updateFAQ(faq.id, { enabled: e.target.checked })
              }
              className="h-4 w-4 shrink-0 accent-indigo-600"
            />
          </label>
        </div>

        {/* Answer Preview */}
        <p className="line-clamp-3 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {answer || "No answer provided yet."}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4 dark:border-white/5">
        <button
          type="button"
          onClick={() => onEdit(faq)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:flex-none dark:border-white/10 dark:bg-[#0f172a] dark:text-slate-300"
        >
          <Edit3 size={14} className="shrink-0" />
          <span>{t.faqManagement?.edit || "Edit"}</span>
        </button>

        <button
          type="button"
          onClick={() => deleteFAQ(faq.id)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-500 hover:text-white sm:flex-none"
        >
          <Trash2 size={14} className="shrink-0" />
          <span>{t.faqManagement?.delete || "Delete"}</span>
        </button>
      </div>
    </div>
  );
}