import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import { BarChart3, Hash, Type } from "lucide-react";

export default function HeroStatsCard() {
  const { hero, updateHero } = useHero();
  const { t } = useTheme();

  const management = t?.heroManagement || {};
  const statsText = management.stats || {};

  const statsList = hero?.stats || [];

  // Normalize old string titles into bilingual structure
  const normalizeTitle = (title) => {
    if (typeof title === "object" && title !== null) {
      return {
        en: title.en || "",
        ar: title.ar || "",
      };
    }

    return {
      en: title || "",
      ar: "",
    };
  };

  const handleTitleChange = (index, langKey, value) => {
    const updated = [...statsList];
    const currentTitle = normalizeTitle(updated[index]?.title);

    updated[index] = {
      ...updated[index],
      title: {
        ...currentTitle,
        [langKey]: value,
      },
    };

    updateHero({
      stats: updated,
    });
  };

  const handleValueChange = (index, value) => {
    const updated = [...statsList];

    updated[index] = {
      ...updated[index],
      value: value === "" ? "" : Number(value),
    };

    updateHero({
      stats: updated,
    });
  };

  const getTitle = (title) => {
    const normalized = normalizeTitle(title);

    return (
      normalized.en ||
      normalized.ar ||
      statsText.untitled ||
      "Untitled"
    );
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 md:p-8">
      
      {/* Background Glow Effect */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex items-center gap-3.5 border-b border-slate-200 pb-5 dark:border-white/10">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
          <BarChart3 className="h-5.5 w-5.5" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {statsText.title || "Hero Statistics"}
          </h2>

          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {statsText.subtitle ||
              "Manage key metrics and numbers shown in hero section"}
          </p>
        </div>
      </div>

      {/* Stats List */}
      <div className="relative z-10 space-y-4">
        {statsList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-8 text-center dark:border-white/10 dark:bg-[#0f172a]">
            <p className="text-sm font-medium italic text-slate-500 dark:text-slate-400">
              {statsText.empty || "No statistics added yet."}
            </p>
          </div>
        ) : (
          statsList.map((item, index) => {
            const title = normalizeTitle(item?.title);

            return (
              <div
                key={item?.id || index}
                className="group space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-200 hover:border-emerald-500/40 hover:bg-white dark:border-white/10 dark:bg-[#0f172a] dark:hover:border-emerald-500/40"
              >
                {/* Stat Card Header */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
                  <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    Stat #{index + 1}
                  </span>

                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {getTitle(item?.title)}:{" "}
                    <strong className="font-bold text-slate-900 dark:text-white">
                      {item?.value ?? 0}
                    </strong>
                  </span>
                </div>

                {/* Form Inputs */}
                <div className="grid grid-cols-1 gap-4">
                  {/* English Metric Title */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      <Type size={12} className="text-emerald-500" />
                      <span>
                        {statsText.english || "English Metric Title"}
                      </span>
                    </label>

                    <input
                      type="text"
                      value={title.en}
                      placeholder={
                        statsText.englishPlaceholder || "Active Users"
                      }
                      onChange={(e) =>
                        handleTitleChange(index, "en", e.target.value)
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-500"
                    />
                  </div>

                  {/* Arabic Metric Title */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      <Type size={12} className="text-emerald-500" />
                      <span>
                        {statsText.arabic || "Arabic Metric Title"}
                      </span>
                    </label>

                    <input
                      type="text"
                      dir="rtl"
                      value={title.ar}
                      placeholder={
                        statsText.arabicPlaceholder || "المستخدمون النشطون"
                      }
                      onChange={(e) =>
                        handleTitleChange(index, "ar", e.target.value)
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-500"
                    />
                  </div>

                  {/* Metric Value */}
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      <Hash size={12} className="text-emerald-500" />
                      <span>
                        {statsText.metricValue || "Metric Value"}
                      </span>
                    </label>

                    <input
                      type="number"
                      value={item?.value ?? ""}
                      placeholder={
                        statsText.metricValuePlaceholder || "1000"
                      }
                      onChange={(e) =>
                        handleValueChange(index, e.target.value)
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}