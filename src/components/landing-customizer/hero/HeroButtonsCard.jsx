import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import { MousePointerClick, Link2, Type, Sparkles } from "lucide-react";

export default function HeroButtonsCard() {
  const { hero, updateHero } = useHero();
  const { t, lang } = useTheme();

  const management = t?.heroManagement || {};
  const buttonsText = management.buttons || {};

  const currentLang = lang === "ar" ? "ar" : "en";

  // Helper function to extract button text cleanly (handles object vs string fallback)
  const getButtonText = (btn) => {
    if (!btn?.text) return "";
    if (typeof btn.text === "object") {
      return btn.text[currentLang] || btn.text.en || btn.text.ar || "";
    }
    return btn.text;
  };

  const handlePrimaryTextChange = (langKey, value) => {
    const existingText =
      typeof hero?.primaryButton?.text === "object"
        ? hero.primaryButton.text
        : { en: hero?.primaryButton?.text || "", ar: "" };

    updateHero({
      primaryButton: {
        ...hero?.primaryButton,
        text: {
          ...existingText,
          [langKey]: value,
        },
      },
    });
  };

  const handleSecondaryTextChange = (langKey, value) => {
    const existingText =
      typeof hero?.secondaryButton?.text === "object"
        ? hero.secondaryButton.text
        : { en: hero?.secondaryButton?.text || "", ar: "" };

    updateHero({
      secondaryButton: {
        ...hero?.secondaryButton,
        text: {
          ...existingText,
          [langKey]: value,
        },
      },
    });
  };

  const handlePrimaryLinkChange = (e) => {
    updateHero({
      primaryButton: {
        ...hero?.primaryButton,
        link: e.target.value,
      },
    });
  };

  const handleSecondaryLinkChange = (e) => {
    updateHero({
      secondaryButton: {
        ...hero?.secondaryButton,
        link: e.target.value,
      },
    });
  };

  const primaryTextObj =
    typeof hero?.primaryButton?.text === "object"
      ? hero?.primaryButton?.text
      : { en: hero?.primaryButton?.text || "", ar: "" };

  const secondaryTextObj =
    typeof hero?.secondaryButton?.text === "object"
      ? hero?.secondaryButton?.text
      : { en: hero?.secondaryButton?.text || "", ar: "" };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 md:p-8">
      {/* Background Glow Effect */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-8 flex items-center justify-between border-b border-slate-200 pb-5 dark:border-white/10">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400">
            <MousePointerClick className="h-5.5 w-5.5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {buttonsText.title || "Call to Action Buttons"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {buttonsText.subtitle || "Configure your primary & secondary buttons"}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-50/50 px-3 py-1 text-xs font-semibold text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Interactive CTA</span>
        </div>
      </div>

      {/* Buttons Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Primary Button Settings */}
        <div className="rounded-2xl border border-indigo-200/60 bg-indigo-50/40 p-5 dark:border-indigo-500/20 dark:bg-[#0f172a]/60">
          <div className="mb-5 flex items-center justify-between border-b border-indigo-200/50 pb-3 dark:border-indigo-500/20">
            <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
              {buttonsText.primary || "Primary Button"}
            </h3>
            {/* Live Preview Button */}
            <span className="max-w-[140px] truncate rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 dark:bg-indigo-500">
              {getButtonText(hero?.primaryButton) || buttonsText.preview || "Preview"}
            </span>
          </div>

          <div className="space-y-4">
            {/* English Text Input */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="text-indigo-500" />
                English Button Text
              </label>
              <input
                type="text"
                value={primaryTextObj.en || ""}
                onChange={(e) => handlePrimaryTextChange("en", e.target.value)}
                placeholder="Buy Now"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Arabic Text Input */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="text-indigo-500" />
                Arabic Button Text
              </label>
              <input
                type="text"
                dir="rtl"
                value={primaryTextObj.ar || ""}
                onChange={(e) => handlePrimaryTextChange("ar", e.target.value)}
                placeholder="اشترِ الآن"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Target Link */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Link2 size={14} className="text-indigo-500" />
                {buttonsText.targetLink || "Target Link / URL"}
              </label>
              <input
                type="text"
                value={hero?.primaryButton?.link || ""}
                onChange={handlePrimaryLinkChange}
                placeholder="/pricing"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* Secondary Button Settings */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#0f172a]">
          <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400 dark:bg-slate-500" />
              {buttonsText.secondary || "Secondary Button"}
            </h3>
            {/* Live Preview Button */}
            <span className="max-w-[140px] truncate rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-[#111827] dark:text-slate-200">
              {getButtonText(hero?.secondaryButton) || buttonsText.preview || "Preview"}
            </span>
          </div>

          <div className="space-y-4">
            {/* English Text Input */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="text-slate-400" />
                English Button Text
              </label>
              <input
                type="text"
                value={secondaryTextObj.en || ""}
                onChange={(e) => handleSecondaryTextChange("en", e.target.value)}
                placeholder="Live Demo"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Arabic Text Input */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="text-slate-400" />
                Arabic Button Text
              </label>
              <input
                type="text"
                dir="rtl"
                value={secondaryTextObj.ar || ""}
                onChange={(e) => handleSecondaryTextChange("ar", e.target.value)}
                placeholder="عرض مباشر"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            {/* Target Link */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Link2 size={14} className="text-slate-400" />
                {buttonsText.targetLink || "Target Link / URL"}
              </label>
              <input
                type="text"
                value={hero?.secondaryButton?.link || ""}
                onChange={handleSecondaryLinkChange}
                placeholder="https://demo.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}