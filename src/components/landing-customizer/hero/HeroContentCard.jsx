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
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 md:p-8">

      {/* Dynamic Background Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-8 flex items-center justify-between border-b border-slate-200 pb-5 dark:border-white/10">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
            <Edit3 className="h-5.5 w-5.5" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {management.content?.title || "Hero Content"}
            </h2>

            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {management.content?.subtitle ||
                "Main text elements for your hero header"}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-50/50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 sm:flex">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Live Editor</span>
        </div>
      </div>

      {/* Form Fields */}
      <div className="relative z-10 space-y-6">

        {/* Badge */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            {management.content?.badge || "Badge Text"}
          </label>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* English */}
            <div>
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Arabic */}
            <div dir="rtl">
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* Titles */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* Main Title */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {management.content?.mainTitle || "Main Title"}
            </label>

            <div className="space-y-3">
              <input
                type="text"
                value={hero?.title?.en || ""}
                placeholder="Build Modern SaaS"
                onChange={(e) =>
                  updateLocalizedField("title", "en", e.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />

              <input
                type="text"
                dir="rtl"
                value={hero?.title?.ar || ""}
                placeholder="ابنِ مشروع SaaS حديث"
                onChange={(e) =>
                  updateLocalizedField("title", "ar", e.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Title Highlight */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {management.content?.titleHighlight || "Title Highlight"}
            </label>

            <div className="space-y-3">
              <input
                type="text"
                value={hero?.titleHighlight?.en || ""}
                placeholder="Faster Than Ever"
                onChange={(e) =>
                  updateLocalizedField(
                    "titleHighlight",
                    "en",
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />

              <input
                type="text"
                dir="rtl"
                value={hero?.titleHighlight?.ar || ""}
                placeholder="أسرع من أي وقت مضى"
                onChange={(e) =>
                  updateLocalizedField(
                    "titleHighlight",
                    "ar",
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            {management.content?.description || "Description"}
          </label>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* English */}
            <textarea
              rows={5}
              value={hero?.description?.en || ""}
              placeholder="Launch your next SaaS project with a production-ready dashboard template..."
              onChange={(e) =>
                updateLocalizedField(
                  "description",
                  "en",
                  e.target.value
                )
              }
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
            />

            {/* Arabic */}
            <textarea
              rows={5}
              dir="rtl"
              value={hero?.description?.ar || ""}
              placeholder="أطلق مشروع SaaS القادم باستخدام قالب لوحة تحكم جاهز للإنتاج..."
              onChange={(e) =>
                updateLocalizedField(
                  "description",
                  "ar",
                  e.target.value
                )
              }
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Browser Title */}
        <div>
          <label className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Browser Title
          </label>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <input
              type="text"
              value={hero?.browserTitle?.en || ""}
              placeholder="SaaS Core Pro"
              onChange={(e) =>
                updateBrowserTitle("en", e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
            />

            <input
              type="text"
              dir="rtl"
              value={hero?.browserTitle?.ar || ""}
              placeholder="SaaS Core Pro"
              onChange={(e) =>
                updateBrowserTitle("ar", e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

      </div>
    </div>
  );
}