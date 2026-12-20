import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import { MousePointerClick, Link2, Type, Sparkles } from "lucide-react";

export default function HeroButtonsCard() {
  const { hero, updateHero } = useHero();
  const { t, lang } = useTheme();

  const management = t?.heroManagement || {};
  const buttonsText = management.buttons || {};

  const currentLang = lang === "ar" ? "ar" : "en";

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
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:p-6 md:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 sm:h-11 sm:w-11">
            <MousePointerClick className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-xl">
              {buttonsText.title || "Call to Action Buttons"}
            </h2>
            <p className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {buttonsText.subtitle || "Configure your primary & secondary buttons"}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-1.5 self-start rounded-full border border-violet-500/20 bg-violet-50/50 px-3 py-1 text-xs font-semibold text-violet-600 dark:bg-violet-500/10 dark:text-violet-300 sm:flex">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Interactive CTA</span>
        </div>
      </div>

      {/* Buttons Grid */}
      <div className="relative z-10 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 sm:gap-6">
        {/* Primary Button Settings */}
        <div className="min-w-0 rounded-2xl border border-indigo-200/60 bg-indigo-50/40 p-3 dark:border-indigo-500/20 dark:bg-[#0f172a]/60 sm:p-5">
          <div className="mb-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-indigo-200/50 pb-3 dark:border-indigo-500/20">
            <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
              {buttonsText.primary || "Primary Button"}
            </h3>

            <span className="max-w-full truncate rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 dark:bg-indigo-500 sm:max-w-[140px]">
              {getButtonText(hero?.primaryButton) || buttonsText.preview || "Preview"}
            </span>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="shrink-0 text-indigo-500" />
                English Button Text
              </label>
              <input
                type="text"
                value={primaryTextObj.en || ""}
                onChange={(e) => handlePrimaryTextChange("en", e.target.value)}
                placeholder="Buy Now"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="shrink-0 text-indigo-500" />
                Arabic Button Text
              </label>
              <input
                type="text"
                dir="rtl"
                value={primaryTextObj.ar || ""}
                onChange={(e) => handlePrimaryTextChange("ar", e.target.value)}
                placeholder="اشترِ الآن"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Link2 size={14} className="shrink-0 text-indigo-500" />
                {buttonsText.targetLink || "Target Link / URL"}
              </label>
              <input
                type="text"
                value={hero?.primaryButton?.link || ""}
                onChange={handlePrimaryLinkChange}
                placeholder="/pricing"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0f172a] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>
          </div>
        </div>

        {/* Secondary Button Settings */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-[#0f172a] sm:p-5">
          <div className="mb-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-white/10">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
              {buttonsText.secondary || "Secondary Button"}
            </h3>

            <span className="max-w-full truncate rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-[#111827] dark:text-slate-200 sm:max-w-[140px]">
              {getButtonText(hero?.secondaryButton) || buttonsText.preview || "Preview"}
            </span>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="shrink-0 text-slate-400" />
                English Button Text
              </label>
              <input
                type="text"
                value={secondaryTextObj.en || ""}
                onChange={(e) => handleSecondaryTextChange("en", e.target.value)}
                placeholder="Live Demo"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Type size={14} className="shrink-0 text-slate-400" />
                Arabic Button Text
              </label>
              <input
                type="text"
                dir="rtl"
                value={secondaryTextObj.ar || ""}
                onChange={(e) => handleSecondaryTextChange("ar", e.target.value)}
                placeholder="عرض مباشر"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Link2 size={14} className="shrink-0 text-slate-400" />
                {buttonsText.targetLink || "Target Link / URL"}
              </label>
              <input
                type="text"
                value={hero?.secondaryButton?.link || ""}
                onChange={handleSecondaryLinkChange}
                placeholder="https://demo.com"
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#111827] dark:text-white dark:placeholder:text-slate-500 sm:px-4"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}