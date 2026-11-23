import useCTA from "../../../hooks/useCTA";
import useTheme from "../../../hooks/useTheme";

export default function CTACard({ cta }) {
  const { updateCTA } = useCTA();
  const { t } = useTheme();

  const updateText = (field, language, value) => {
    updateCTA({
      [field]: {
        ...(cta[field] || {}),
        [language]: value,
      },
    });
  };

  return (
    <div className="
      overflow-hidden
      rounded-3xl
      border
      border-slate-200/80
      bg-white
      shadow-xl
      shadow-slate-200/50
      transition-all
      duration-300
      dark:border-white/10
      dark:bg-[#111827]
      dark:shadow-none
    ">
      {/* Header */}
      <div className="
        flex
        items-center
        justify-between
        border-b
        border-slate-200
        bg-slate-50
        px-6
        py-5
        dark:border-white/10
        dark:bg-[#1e293b]/50
      ">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.ctaManagement.title}
        </h2>

        <label className="
          flex
          cursor-pointer
          items-center
          gap-3
          rounded-xl
          border
          border-slate-200
          bg-white
          px-3.5
          py-2
          shadow-sm
          transition
          hover:border-slate-300
          dark:border-white/5
          dark:bg-[#0f172a]
          dark:hover:border-white/10
        ">
          <span className={`text-xs font-semibold ${
            cta.enabled ? "text-emerald-500 dark:text-emerald-400" : "text-slate-500"
          }`}>
            {cta.enabled
              ? t.ctaManagement.active
              : t.ctaManagement.hidden}
          </span>

          <input
            type="checkbox"
            checked={cta.enabled}
            onChange={(e) =>
              updateCTA({
                enabled: e.target.checked,
              })
            }
            className="
              h-4
              w-4
              rounded
              border-slate-300
              bg-white
              accent-indigo-600
              focus:ring-0
              focus:ring-offset-0
              dark:border-white/20
              dark:bg-[#111827]
            "
          />
        </label>
      </div>

      <div className="space-y-6 p-6">
        {/* Badge */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.ctaManagement.badge}
          </label>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* English */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                English
              </label>

              <input
                dir="ltr"
                value={cta.badge?.en || ""}
                onChange={(e) =>
                  updateText("badge", "en", e.target.value)
                }
                placeholder="Badge text..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Arabic */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                العربية
              </label>

              <input
                dir="rtl"
                value={cta.badge?.ar || ""}
                onChange={(e) =>
                  updateText("badge", "ar", e.target.value)
                }
                placeholder="نص الشارة..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.ctaManagement.titleLabel}
          </label>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* English */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                English
              </label>

              <input
                dir="ltr"
                value={cta.title?.en || ""}
                onChange={(e) =>
                  updateText("title", "en", e.target.value)
                }
                placeholder="CTA title..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Arabic */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                العربية
              </label>

              <input
                dir="rtl"
                value={cta.title?.ar || ""}
                onChange={(e) =>
                  updateText("title", "ar", e.target.value)
                }
                placeholder="عنوان CTA..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.ctaManagement.description}
          </label>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* English */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                English
              </label>

              <textarea
                dir="ltr"
                rows={4}
                value={cta.description?.en || ""}
                onChange={(e) =>
                  updateText("description", "en", e.target.value)
                }
                placeholder="CTA description..."
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Arabic */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                العربية
              </label>

              <textarea
                dir="rtl"
                rows={4}
                value={cta.description?.ar || ""}
                onChange={(e) =>
                  updateText("description", "ar", e.target.value)
                }
                placeholder="وصف CTA..."
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>
          </div>
        </div>

        {/* Primary Button */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.ctaManagement.primaryButton}
          </label>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* English */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                English
              </label>

              <input
                dir="ltr"
                value={cta.primaryText?.en || ""}
                onChange={(e) =>
                  updateText("primaryText", "en", e.target.value)
                }
                placeholder="Button text..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Arabic */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                العربية
              </label>

              <input
                dir="rtl"
                value={cta.primaryText?.ar || ""}
                onChange={(e) =>
                  updateText("primaryText", "ar", e.target.value)
                }
                placeholder="نص الزر..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Link */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Link
              </label>

              <input
                dir="ltr"
                value={cta.primaryLink || ""}
                onChange={(e) =>
                  updateCTA({
                    primaryLink: e.target.value,
                  })
                }
                placeholder="/checkout/standard"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>
          </div>
        </div>

        {/* Secondary Button */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {t.ctaManagement.secondaryButton}
          </label>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* English */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                English
              </label>

              <input
                dir="ltr"
                value={cta.secondaryText?.en || ""}
                onChange={(e) =>
                  updateText("secondaryText", "en", e.target.value)
                }
                placeholder="Button text..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Arabic */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                العربية
              </label>

              <input
                dir="rtl"
                value={cta.secondaryText?.ar || ""}
                onChange={(e) =>
                  updateText("secondaryText", "ar", e.target.value)
                }
                placeholder="نص الزر..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>

            {/* Link */}
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                Link
              </label>

              <input
                dir="ltr"
                value={cta.secondaryLink || ""}
                onChange={(e) =>
                  updateCTA({
                    secondaryLink: e.target.value,
                  })
                }
                placeholder="/showcase"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}