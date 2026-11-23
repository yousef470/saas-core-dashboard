import { useState } from "react";
import useFeatures from "../hooks/useFeatures";
import useTheme from "../hooks/useTheme";
import AddFeatureModal from "../components/landing-customizer/features/AddFeatureModal";
import {
  Pencil,
  Trash2,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  Sparkles,
  Layers,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function FeatureManagement() {
  const { features, deleteFeature, toggleFeature } = useFeatures();
  const { lang, t } = useTheme();

  const currentLang = lang === "ar" ? "ar" : "en";

  const getLocalizedText = (value) => {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[currentLang] || value.en || value.ar || "";
  };

  const createEmptyForm = () => ({
    title: { en: "", ar: "" },
    description: { en: "", ar: "" },
    category: "Core",
    image: "",
    icon: "LayoutDashboard",
    bullets: {
      en: ["", "", ""],
      ar: ["", "", ""],
    },
  });

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState(createEmptyForm);
  const [editingFeature, setEditingFeature] = useState(null);

  const filteredFeatures = features
    .filter((feature) => {
      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        !searchTerm ||
        feature.title?.en?.toLowerCase().includes(searchTerm) ||
        feature.title?.ar?.toLowerCase().includes(searchTerm) ||
        feature.description?.en?.toLowerCase().includes(searchTerm) ||
        feature.description?.ar?.toLowerCase().includes(searchTerm);

      const matchesCategory =
        categoryFilter === "All" || feature.category === categoryFilter;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return getLocalizedText(a.title).localeCompare(
            getLocalizedText(b.title)
          );
        case "category":
          return a.category.localeCompare(b.category);
        case "enabled":
          return Number(b.enabled) - Number(a.enabled);
        case "disabled":
          return Number(a.enabled) - Number(b.enabled);
        default:
          return 0;
      }
    });

  const totalFeatures = features.length;
  const enabledFeatures = features.filter((f) => f.enabled).length;
  const disabledFeatures = features.filter((f) => !f.enabled).length;
  const totalCategories = new Set(features.map((f) => f.category)).size;

  const categories = [
    "All",
    ...new Set(features.map((f) => f.category)),
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t?.featureManagement?.title || "Feature Management"}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t?.featureManagement?.subtitle || "Manage product features, categories, and availability."}
          </p>
        </div>

        <button
          onClick={() => {
            setEditingFeature(null);
            setForm(createEmptyForm());
            setShowModal(true);
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span>{t?.featureManagement?.addFeature || "Add Feature"}</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Features */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.featureManagement?.totalFeatures || "Total Features"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300">
              <Layers size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {totalFeatures}
          </h2>
        </div>

        {/* Enabled Features */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.featureManagement?.enabled || "Enabled"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {enabledFeatures}
          </h2>
        </div>

        {/* Disabled Features */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.featureManagement?.disabled || "Disabled"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
              <XCircle size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-rose-600 dark:text-rose-400">
            {disabledFeatures}
          </h2>
        </div>

        {/* Total Categories */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t?.featureManagement?.categories || "Categories"}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              <Filter size={16} />
            </div>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {totalCategories}
          </h2>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rtl:right-3.5 rtl:left-auto" />
          <input
            type="text"
            placeholder={t?.featureManagement?.searchPlaceholder || "Search features..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 rtl:pl-4 rtl:pr-10"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rtl:right-3.5 rtl:left-auto" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full h-11 cursor-pointer rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-xs font-medium text-slate-900 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 rtl:pl-4 rtl:pr-10"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? (t?.featureManagement?.all || "All Categories") : category}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Select */}
        <div className="relative">
          <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 rtl:right-3.5 rtl:left-auto" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full h-11 cursor-pointer rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-xs font-medium text-slate-900 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500 rtl:pl-4 rtl:pr-10"
          >
            <option value="name">{t?.featureManagement?.sortByName || "Sort by Name"}</option>
            <option value="category">{t?.featureManagement?.sortByCategory || "Sort by Category"}</option>
            <option value="enabled">{t?.featureManagement?.enabledFirst || "Enabled First"}</option>
            <option value="disabled">{t?.featureManagement?.disabledFirst || "Disabled First"}</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              <tr>
                <th className="p-4 text-start">{t?.featureManagement?.feature || "Feature"}</th>
                <th className="p-4 text-start">{t?.featureManagement?.category || "Category"}</th>
                <th className="p-4 text-center">{t?.featureManagement?.status || "Status"}</th>
                <th className="p-4 text-center">{t?.featureManagement?.actionsLabel || "Actions"}</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {filteredFeatures.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                    {t?.featureManagement?.noResults || "No features found matching your criteria."}
                  </td>
                </tr>
              ) : (
                filteredFeatures.map((feature) => (
                  <tr key={feature.id} className="transition-colors hover:bg-slate-50/50 dark:hover:bg-white/[0.02]">
                    <td className="p-4 text-start">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {getLocalizedText(feature.title) || t?.featureManagement?.untitledFeature || "Untitled Feature"}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {getLocalizedText(feature.description)}
                      </div>
                    </td>

                    <td className="p-4 text-start font-medium text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-bold dark:border-white/10 dark:bg-white/5">
                        {feature.category}
                      </span>
                    </td>

                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            feature.enabled
                              ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                              : "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
                          }`}
                        >
                          {feature.enabled ? (t?.featureManagement?.enabled || "Enabled") : (t?.featureManagement?.disabled || "Disabled")}
                        </span>

                        <button
                          onClick={() => toggleFeature(feature.id)}
                          className="relative inline-flex shrink-0 cursor-pointer items-center"
                        >
                          <input
                            type="checkbox"
                            checked={feature.enabled}
                            onChange={() => {}}
                            className="peer sr-only"
                          />
                          <div className="peer h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
                        </button>
                      </div>
                    </td>

                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingFeature(feature);

                            setForm({
                              title:
                                typeof feature.title === "object" && feature.title !== null
                                  ? { en: feature.title.en || "", ar: feature.title.ar || "" }
                                  : { en: feature.title || "", ar: "" },

                              description:
                                typeof feature.description === "object" && feature.description !== null
                                  ? { en: feature.description.en || "", ar: feature.description.ar || "" }
                                  : { en: feature.description || "", ar: "" },

                              category: feature.category || "Core",
                              image: feature.image || "",
                              icon: feature.icon || "LayoutDashboard",

                              bullets:
                                typeof feature.bullets === "object" &&
                                feature.bullets !== null &&
                                !Array.isArray(feature.bullets)
                                  ? { en: feature.bullets.en || [""], ar: feature.bullets.ar || [""] }
                                  : {
                                      en: Array.isArray(feature.bullets) ? feature.bullets : ["", "", ""],
                                      ar: ["", "", ""],
                                    },
                            });

                            setShowModal(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 transition-all hover:bg-indigo-600 hover:text-white active:scale-95 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm(t?.featureManagement?.deleteConfirmation || "Are you sure you want to delete this feature?")) {
                              deleteFeature(feature.id);
                            }
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition-all hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddFeatureModal
        open={showModal}
        feature={editingFeature}
        form={form}
        setForm={setForm}
        onClose={() => {
          setShowModal(false);
          setEditingFeature(null);
        }}
      />
    </div>
  );
}