import useHero from "../../../hooks/useHero";
import { Sparkles, Edit3 } from "lucide-react";
import useTheme from "../../../hooks/useTheme";

export default function HeroContentCard() {
  const { t } = useTheme();
  const management = t?.heroManagement || {};
  const { hero, updateHero } = useHero();

  const updateLocalizedField = (field, lang, value) => {
    updateHero({
      [field]: {
        ...(hero?.[field] || {}),
        [lang]: value,
      },
    });
  };

  const updateBrowserTitle = (lang, value) => {
    updateHero({
      browserTitle: {
        ...(hero?.browserTitle || {}),
        [lang]: value,
      },
    });
  };

  return (
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:p-6 md:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 sm:h-11 sm:w-11">
            <Edit3 className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-xl">
              {management.content?.title || "Hero Content"}
            </h2>

            <p className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {management.content?.subtitle ||
                "Main text elements for your hero header"}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-1.5 self-start rounded-full border border-indigo-500/20 bg-indigo-50/50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 sm:flex">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Live Editor</span>
        </div>
      </div>

      {/* Form Fields */}
      <div className="relative z-10 min-w-0 space-y-6">
        {/* Badge */}
        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            {management.content?.badge || "Badge Text"}
          </label>

          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="min-w-0">
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                English
              </label>

              <input
                type="text"
                value={hero?.badge?.en || ""}
                placeholder="🚀 Production Ready Dashboard"
                onChange={(e) =>
                  updateLocalizedField("badge", "en", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>

            <div className="min-w-0" dir="rtl">
              <label className="mb-1.5 block text-right text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                العربية
              </label>

              <input
                type="text"
                value={hero?.badge?.ar || ""}
                placeholder="🚀 لوحة تحكم جاهزة للإنتاج"
                onChange={(e) =>
                  updateLocalizedField("badge", "ar", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>
          </div>
        </div>

        {/* Titles */}
        <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
          <div className="min-w-0">
            <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {management.content?.mainTitle || "Main Title"}
            </label>

            <div className="min-w-0 space-y-3">
              <input
                type="text"
                value={hero?.title?.en || ""}
                placeholder="Build Modern SaaS"
                onChange={(e) =>
                  updateLocalizedField("title", "en", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />

              <input
                type="text"
                dir="rtl"
                value={hero?.title?.ar || ""}
                placeholder="ابنِ مشروع SaaS حديث"
                onChange={(e) =>
                  updateLocalizedField("title", "ar", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {management.content?.titleHighlight || "Title Highlight"}
            </label>

            <div className="min-w-0 space-y-3">
              <input
                type="text"
                value={hero?.titleHighlight?.en || ""}
                placeholder="Faster Than Ever"
                onChange={(e) =>
                  updateLocalizedField("titleHighlight", "en", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />

              <input
                type="text"
                dir="rtl"
                value={hero?.titleHighlight?.ar || ""}
                placeholder="أسرع من أي وقت مضى"
                onChange={(e) =>
                  updateLocalizedField("titleHighlight", "ar", e.target.value)
                }
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            {management.content?.description || "Description"}
          </label>

          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <textarea
              rows={5}
              value={hero?.description?.en || ""}
              placeholder="Launch your next SaaS project with a production-ready dashboard template..."
              onChange={(e) =>
                updateLocalizedField("description", "en", e.target.value)
              }
              className="w-full min-w-0 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
            />

            <textarea
              rows={5}
              dir="rtl"
              value={hero?.description?.ar || ""}
              placeholder="أطلق مشروع SaaS القادم باستخدام قالب لوحة تحكم جاهز للإنتاج..."
              onChange={(e) =>
                updateLocalizedField("description", "ar", e.target.value)
              }
              className="w-full min-w-0 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
            />
          </div>
        </div>

        {/* Browser Title */}
        <div className="min-w-0">
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Browser Title
          </label>

          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              value={hero?.browserTitle?.en || ""}
              placeholder="SaaS Core Pro"
              onChange={(e) => updateBrowserTitle("en", e.target.value)}
              className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
            />

            <input
              type="text"
              dir="rtl"
              value={hero?.browserTitle?.ar || ""}
              placeholder="SaaS Core Pro"
              onChange={(e) => updateBrowserTitle("ar", e.target.value)}
              className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
}