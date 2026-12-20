import useHero from "../../../hooks/useHero";
import useTheme from "../../../hooks/useTheme";
import { Cpu, Plus, Trash2, Code2, Type } from "lucide-react";

export default function HeroTechStackCard() {
  const { hero, updateHero } = useHero();
  const { t, lang } = useTheme();

  const management = t?.heroManagement || {};
  const techText = management.techStack || {};

  const currentLang = lang === "ar" ? "ar" : "en";

  const techList = hero?.techStack || [];

  const getTechText = (tech) => {
    if (!tech) return "";

    if (typeof tech === "object") {
      return (
        tech.text?.[currentLang] ||
        tech.text?.en ||
        tech.text?.ar ||
        ""
      );
    }

    return tech;
  };

  const normalizeTech = (tech, index) => {
    if (typeof tech === "object" && tech !== null) {
      return {
        ...tech,
        id: tech.id || `tech-${index}`,
        text:
          typeof tech.text === "object"
            ? {
                en: tech.text.en || "",
                ar: tech.text.ar || "",
              }
            : {
                en: tech.text || "",
                ar: "",
              },
      };
    }

    return {
      id: `tech-${index}`,
      text: {
        en: tech || "",
        ar: "",
      },
    };
  };

  const handleChange = (index, langKey, value) => {
    const updated = [...techList];
    const current = normalizeTech(updated[index], index);

    updated[index] = {
      ...current,
      text: {
        ...current.text,
        [langKey]: value,
      },
    };

    updateHero({
      techStack: updated,
    });
  };

  const handleDelete = (index) => {
    updateHero({
      techStack: techList.filter((_, i) => i !== index),
    });
  };

  const handleAdd = () => {
    updateHero({
      techStack: [
        ...techList,
        {
          id: `tech-${techList.length + 1}`,
          text: {
            en: "",
            ar: "",
          },
        },
      ],
    });
  };

  return (
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:p-6 md:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />

      {/* Card Header */}
      <div className="relative z-10 mb-6 flex min-w-0 flex-col gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 sm:h-11 sm:w-11">
            <Code2 className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="break-words text-base font-bold text-slate-900 dark:text-white sm:text-xl">
                {techText.title || "Tech Stack"}
              </h2>

              <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300">
                {techList.length}
              </span>
            </div>

            <p className="mt-0.5 break-words text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {techText.subtitle ||
                "Technologies and frameworks featured in hero"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="hidden items-center justify-center gap-1.5 self-stretch rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600 transition-all duration-200 hover:bg-indigo-600 hover:text-white active:scale-95 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white sm:inline-flex sm:self-auto"
        >
          <Plus size={16} />
          <span>{techText.addTech || "Add Tech"}</span>
        </button>
      </div>

      {/* Tech Stack List */}
      <div className="relative z-10 min-w-0">
        {techList.length === 0 ? (
          <div className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-10 text-center dark:border-white/10 dark:bg-[#0f172a]">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 dark:border-white/10 dark:bg-slate-800 dark:text-slate-500">
              <Cpu size={24} />
            </div>

            <p className="mb-4 break-words px-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              {techText.empty || "No technologies added yet."}
            </p>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-200 hover:bg-indigo-500 active:scale-95"
            >
              <Plus size={16} className="shrink-0" />
              <span>{techText.addFirst || "Add First Technology"}</span>
            </button>
          </div>
        ) : (
          <div className="min-w-0 space-y-4">
            {techList.map((tech, index) => {
              const normalized = normalizeTech(tech, index);

              return (
                <div
                  key={normalized.id || index}
                  className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-3 transition-all duration-200 dark:border-white/10 dark:bg-[#0f172a] sm:p-5"
                >
                  {/* Tech Header */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                      Tech #{index + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleDelete(index)}
                      title={techText.delete || "Delete technology"}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-500 transition-all duration-200 hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Language Inputs */}
                  <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="min-w-0">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        <Type size={12} className="shrink-0 text-cyan-500" />
                        <span>{techText.english || "English"}</span>
                      </label>

                      <input
                        type="text"
                        value={normalized.text.en || ""}
                        onChange={(e) =>
                          handleChange(index, "en", e.target.value)
                        }
                        placeholder="React 19"
                        className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-500 sm:px-4"
                      />
                    </div>

                    <div className="min-w-0">
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        <Type size={12} className="shrink-0 text-cyan-500" />
                        <span>{techText.arabic || "Arabic"}</span>
                      </label>

                      <input
                        type="text"
                        dir="rtl"
                        value={normalized.text.ar || ""}
                        onChange={(e) =>
                          handleChange(index, "ar", e.target.value)
                        }
                        placeholder="ريأكت 19"
                        className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-500 sm:px-4"
                      />
                    </div>
                  </div>

                  {/* Current Language Preview */}
                  <div className="mt-4 flex min-w-0 flex-col gap-2 rounded-xl border border-cyan-500/10 bg-cyan-500/5 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {techText.preview || "Preview"}
                    </span>

                    <span className="break-words text-xs font-bold text-cyan-600 dark:text-cyan-400 sm:text-right">
                      {getTechText(normalized) ||
                        techText.emptyValue ||
                        "Not set"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mobile Add Button */}
        {techList.length > 0 && (
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 py-3 text-xs font-bold text-indigo-600 transition-all duration-200 active:scale-95 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 sm:hidden"
          >
            <Plus size={16} />
            <span>{techText.addTechnology || "Add Technology"}</span>
          </button>
        )}
      </div>
    </div>
  );
}