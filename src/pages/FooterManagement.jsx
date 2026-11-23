import useFooter from "../hooks/useFooter";
import useTheme from "../hooks/useTheme";
import FooterCard from "../components/landing-customizer/footer/FooterCard";
import { RotateCcw } from "lucide-react";

export default function FooterManagement() {
  const { footer, resetFooter } = useFooter();
  const { t } = useTheme();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            {t.footerManagement.pageTitle}
          </h1>

          <p className="mt-1.5 text-sm text-slate-500 sm:text-base dark:text-slate-400">
            {t.footerManagement.pageDescription}
          </p>
        </div>

        <button
          onClick={resetFooter}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-red-500/20
            bg-red-500/10
            px-4
            py-2.5
            text-sm
            font-semibold
            text-red-600
            shadow-sm
            transition
            hover:bg-red-500
            hover:text-white
            active:scale-[0.98]
            dark:text-red-400
          "
        >
          <RotateCcw size={16} />
          <span>{t.footerManagement.restoreDefault}</span>
        </button>
      </div>

      {/* Main Content Card */}
      <FooterCard footer={footer} />
    </div>
  );
}