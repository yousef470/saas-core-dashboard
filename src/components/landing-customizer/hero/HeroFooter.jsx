import { RotateCcw } from "lucide-react";
import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";

export default function HeroFooter() {
  const { resetHero } = useHero();
  const { t } = useTheme();

  const management = t?.heroManagement || {};
  const footerText = management.footer || {};

  return (
    <div className="sticky bottom-3 z-30 mt-6 flex min-w-0 flex-col items-stretch justify-between gap-4 rounded-3xl border border-slate-200 bg-white/80 p-4 backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-white/5 sm:bottom-6 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
      {/* Status Info */}
      <div className="flex min-w-0 items-center gap-3 text-left">
        <div className="relative flex h-3 w-3 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-sm font-bold text-slate-900 dark:text-white">
            {footerText.livePreview || "Live Preview Active"}
          </h3>
          <p className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400">
            {footerText.autoSaved ||
              "All updates and changes are auto-saved in real-time."}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
        <button
          type="button"
          onClick={resetHero}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-2.5 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white sm:w-auto"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>{footerText.restoreDefault || "Restore Default"}</span>
        </button>
      </div>
    </div>
  );
}