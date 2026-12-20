import { useEffect, useRef, useState } from "react";

import { createPortal } from "react-dom";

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
  ChevronDown,
  Check,
  Type,
  Languages,
} from "lucide-react";

/* =========================
   Custom Dropdown
========================= */

function CustomDropdown({ value, onChange, options, icon: Icon, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState(null);

  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (!triggerRef.current) return;

      const rect = triggerRef.current.getBoundingClientRect();

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const margin = 12;
      const menuMaxHeight = Math.min(260, viewportHeight - margin * 2);

      const spaceBelow = viewportHeight - rect.bottom - margin;
      const spaceAbove = rect.top - margin;

      const openUpward =
        spaceBelow < Math.min(220, menuMaxHeight) &&
        spaceAbove > spaceBelow;

      const availableHeight = Math.max(
        100,
        Math.min(menuMaxHeight, openUpward ? spaceAbove : spaceBelow),
      );

      const menuWidth = Math.min(
        Math.max(rect.width, 180),
        viewportWidth - margin * 2,
      );

      const isRTL = document.documentElement.dir === "rtl";

      let left = isRTL ? rect.right - menuWidth : rect.left;

      left = Math.max(
        margin,
        Math.min(left, viewportWidth - menuWidth - margin),
      );

      const top = openUpward
        ? Math.max(margin, rect.top - availableHeight - 6)
        : Math.min(
            rect.bottom + 6,
            viewportHeight - availableHeight - margin,
          );

      setPosition({
        top,
        left,
        width: menuWidth,
        maxHeight: availableHeight,
      });
    };

    updatePosition();

    const handleOutsideClick = (event) => {
      if (
        triggerRef.current?.contains(event.target) ||
        menuRef.current?.contains(event.target)
      ) {
        return;
      }

      setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen]);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setPosition(null);
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        className={`flex h-11 w-full min-w-0 items-center gap-3 rounded-2xl border bg-white px-3.5 text-xs font-medium text-slate-900 outline-none transition-colors dark:bg-slate-800 dark:text-white ${
          isOpen
            ? "border-indigo-500 ring-2 ring-indigo-500/15"
            : "border-slate-200 dark:border-white/10"
        }`}
      >
        {Icon && <Icon className="h-4 w-4 shrink-0 text-slate-400" />}

        <span className="min-w-0 flex-1 truncate text-start">
          {selectedOption?.label || placeholder}
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
              maxHeight: position.maxHeight,
            }}
            className="z-[99999] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-slate-900/15 dark:border-white/10 dark:bg-slate-800 dark:shadow-black/40"
          >
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl px-3 py-3 text-start text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="min-w-0 break-words">
                    {option.label}
                  </span>

                  {isSelected && <Check className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}

/* =========================
   Feature Section Settings
========================= */

function FeatureSectionSettings({
  settings,
  onChange,
  t,
}) {
  const fields = [
    {
      key: "badge",
      label: t?.featureManagement?.badgeText || "Badge Text",
      description:
        t?.featureManagement?.badgeDescription ||
        "Small text displayed above the section title.",
      multiline: false,
    },
    {
      key: "title",
      label: t?.featureManagement?.sectionTitle || "Section Title",
      description:
        t?.featureManagement?.sectionTitleDescription ||
        "Main heading displayed in the Features section.",
      multiline: false,
    },
    {
      key: "subtitle",
      label: t?.featureManagement?.sectionSubtitle || "Section Subtitle",
      description:
        t?.featureManagement?.sectionSubtitleDescription ||
        "Description displayed below the section title.",
      multiline: true,
    },
  ];

  const languages = [
    {
      key: "en",
      label: "English",
      direction: "ltr",
    },
    {
      key: "ar",
      label: "العربية",
      direction: "rtl",
    },
  ];

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5 sm:rounded-3xl">
      <div className="flex min-w-0 items-center gap-3 border-b border-slate-200 p-4 dark:border-white/10 sm:p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
          <Type size={19} />
        </div>

        <div className="min-w-0">
          <h2 className="break-words text-sm font-bold text-slate-900 dark:text-white sm:text-base">
            {t?.featureManagement?.sectionContent ||
              "Features Section Content"}
          </h2>

          <p className="mt-1 break-words text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {t?.featureManagement?.sectionContentDescription ||
              "Customize the heading and description displayed on your landing page."}
          </p>
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {fields.map((field) => (
          <div
            key={field.key}
            className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-white/[0.02] sm:p-4"
          >
            <div className="mb-4 min-w-0">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                {field.label}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {field.description}
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-2">
              {languages.map((language) => {
                const value =
                  settings?.[field.key]?.[language.key] || "";

                return (
                  <div
                    key={language.key}
                    className="min-w-0 space-y-2"
                  >
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <Languages
                        size={14}
                        className="shrink-0 text-indigo-500"
                      />

                      {language.label}
                    </label>

                    {field.multiline ? (
                      <textarea
                        dir={language.direction}
                        rows={4}
                        value={value}
                        onChange={(e) =>
                          onChange(
                            field.key,
                            language.key,
                            e.target.value,
                          )
                        }
                        placeholder={
                          language.key === "ar"
                            ? "اكتب الوصف بالعربية..."
                            : "Enter the section description..."
                        }
                        className="w-full min-w-0 resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-relaxed text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                      />
                    ) : (
                      <input
                        type="text"
                        dir={language.direction}
                        value={value}
                        onChange={(e) =>
                          onChange(
                            field.key,
                            language.key,
                            e.target.value,
                          )
                        }
                        placeholder={
                          language.key === "ar"
                            ? "اكتب النص بالعربية..."
                            : "Enter text in English..."
                        }
                        className="h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-500 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================
   Feature Management
========================= */

export default function FeatureManagement() {
  const {
    features,
    deleteFeature,
    toggleFeature,
    sectionSettings,
    updateSectionSettings,
  } = useFeatures();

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

  const handleSectionSettingChange = (field, language, value) => {
    updateSectionSettings({
      [field]: {
        [language]: value,
      },
    });
  };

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
            getLocalizedText(b.title),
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

  const categories = ["All", ...new Set(features.map((f) => f.category))];

  const categoryOptions = categories.map((category) => ({
    value: category,
    label:
      category === "All"
        ? t?.featureManagement?.all || "All Categories"
        : category,
  }));

  const sortOptions = [
    {
      value: "name",
      label: t?.featureManagement?.sortByName || "Sort by Name",
    },
    {
      value: "category",
      label: t?.featureManagement?.sortByCategory || "Sort by Category",
    },
    {
      value: "enabled",
      label: t?.featureManagement?.enabledFirst || "Enabled First",
    },
    {
      value: "disabled",
      label: t?.featureManagement?.disabledFirst || "Disabled First",
    },
  ];

  const handleEdit = (feature) => {
    setEditingFeature(feature);

    setForm({
      title:
        typeof feature.title === "object" && feature.title !== null
          ? {
              en: feature.title.en || "",
              ar: feature.title.ar || "",
            }
          : {
              en: feature.title || "",
              ar: "",
            },

      description:
        typeof feature.description === "object" &&
        feature.description !== null
          ? {
              en: feature.description.en || "",
              ar: feature.description.ar || "",
            }
          : {
              en: feature.description || "",
              ar: "",
            },

      category: feature.category || "Core",
      image: feature.image || "",
      icon: feature.icon || "LayoutDashboard",

      bullets:
        typeof feature.bullets === "object" &&
        feature.bullets !== null &&
        !Array.isArray(feature.bullets)
          ? {
              en: feature.bullets.en || [""],
              ar: feature.bullets.ar || [""],
            }
          : {
              en: Array.isArray(feature.bullets)
                ? feature.bullets
                : ["", "", ""],
              ar: ["", "", ""],
            },
    });

    setShowModal(true);
  };

  const handleDelete = (feature) => {
    if (
      window.confirm(
        t?.featureManagement?.deleteConfirmation ||
          "Are you sure you want to delete this feature?",
      )
    ) {
      deleteFeature(feature.id);
    }
  };

  const handleAdd = () => {
    setEditingFeature(null);
    setForm(createEmptyForm());
    setShowModal(true);
  };

  const getFeatureTitle = (feature) =>
    getLocalizedText(feature.title) ||
    t?.featureManagement?.untitledFeature ||
    "Untitled Feature";

  const getFeatureStatus = (feature) =>
    feature.enabled
      ? t?.featureManagement?.enabled || "Enabled"
      : t?.featureManagement?.disabled || "Disabled";

  return (
    <div className="w-full min-w-0 max-w-full space-y-6 overflow-x-hidden sm:space-y-8">
      {/* Header Section */}

      <div className="flex min-w-0 flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 sm:h-10 sm:w-10 sm:rounded-2xl">
              <Sparkles className="h-5 w-5" />
            </div>

            <h1 className="min-w-0 break-words text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {t?.featureManagement?.title || "Feature Management"}
            </h1>
          </div>

          <p className="mt-2 break-words text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
            {t?.featureManagement?.subtitle ||
              "Manage product features, categories, and availability."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition-colors duration-200 hover:bg-indigo-500 active:scale-95 sm:w-auto"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{t?.featureManagement?.addFeature || "Add Feature"}</span>
        </button>
      </div>

      {/* Features Section Content Settings */}

      <FeatureSectionSettings
        settings={sectionSettings}
        onChange={handleSectionSettingChange}
        t={t}
      />

      {/* Stats Overview */}

      <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: t?.featureManagement?.totalFeatures || "Total Features",
            value: totalFeatures,
            icon: Layers,
            color: "slate",
          },
          {
            label: t?.featureManagement?.enabled || "Enabled",
            value: enabledFeatures,
            icon: CheckCircle2,
            color: "emerald",
          },
          {
            label: t?.featureManagement?.disabled || "Disabled",
            value: disabledFeatures,
            icon: XCircle,
            color: "rose",
          },
          {
            label: t?.featureManagement?.categories || "Categories",
            value: totalCategories,
            icon: Filter,
            color: "indigo",
          },
        ].map((stat) => {
          const StatIcon = stat.icon;

          const colorClasses = {
            slate:
              "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300",
            emerald:
              "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
            rose: "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400",
            indigo:
              "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400",
          };

          const valueClasses = {
            slate: "text-slate-900 dark:text-white",
            emerald: "text-emerald-600 dark:text-emerald-400",
            rose: "text-rose-600 dark:text-rose-400",
            indigo: "text-indigo-600 dark:text-indigo-400",
          };

          return (
            <div
              key={stat.label}
              className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-5 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex min-w-0 items-center justify-between gap-2">
                <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
                  {stat.label}
                </span>

                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${colorClasses[stat.color]}`}
                >
                  <StatIcon size={16} />
                </div>
              </div>

              <h2
                className={`mt-2 text-2xl font-extrabold sm:text-3xl ${valueClasses[stat.color]}`}
              >
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Filters and Controls */}

      <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        {/* Search Input */}

        <div className="relative min-w-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3.5 rtl:left-auto" />

          <input
            type="text"
            placeholder={
              t?.featureManagement?.searchPlaceholder || "Search features..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoComplete="off"
            className="h-11 w-full min-w-0 appearance-none rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-500 rtl:pl-4 rtl:pr-10"
          />
        </div>

        {/* Category Dropdown */}

        <div className="relative min-w-0">
          <CustomDropdown
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={categoryOptions}
            icon={Filter}
            placeholder={t?.featureManagement?.all || "All Categories"}
          />
        </div>

        {/* Sort Dropdown */}

        <div className="relative min-w-0">
          <CustomDropdown
            value={sortBy}
            onChange={setSortBy}
            options={sortOptions}
            icon={ArrowUpDown}
            placeholder={t?.featureManagement?.sortByName || "Sort by Name"}
          />
        </div>
      </div>

      {/* Mobile Feature Cards */}

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:hidden">
        {filteredFeatures.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            {t?.featureManagement?.noResults ||
              "No features found matching your criteria."}
          </div>
        ) : (
          filteredFeatures.map((feature) => (
            <div
              key={feature.id}
              className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                    {getFeatureTitle(feature)}
                  </h3>

                  <p className="mt-1 break-words text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {getLocalizedText(feature.description) ||
                      t?.featureManagement?.noDescription ||
                      "No description"}
                  </p>
                </div>

                <span className="max-w-[40%] shrink-0 break-words rounded-xl border border-slate-200 bg-slate-100 px-2.5 py-1 text-center text-[10px] font-bold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {feature.category}
                </span>
              </div>

              <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    feature.enabled
                      ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                      : "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
                  }`}
                >
                  {getFeatureStatus(feature)}
                </span>

                <button
                  type="button"
                  onClick={() => toggleFeature(feature.id)}
                  aria-label={
                    feature.enabled ? "Disable feature" : "Enable feature"
                  }
                  className="relative inline-flex shrink-0 cursor-pointer items-center"
                >
                  <input
                    type="checkbox"
                    checked={feature.enabled}
                    readOnly
                    className="peer sr-only"
                  />

                  <div className="relative h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => handleEdit(feature)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 text-xs font-bold text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white"
                >
                  <Pencil size={14} />
                  <span>{t?.common?.edit || "Edit"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(feature)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-500 hover:text-white dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
                >
                  <Trash2 size={14} />
                  <span>{t?.common?.delete || "Delete"}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Features Table */}

      <div className="hidden w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5 md:block sm:rounded-3xl">
        <div className="w-full min-w-0 overflow-x-auto">
          <table className="w-full min-w-[650px] text-start text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              <tr>
                <th className="p-3 text-start sm:p-4">
                  {t?.featureManagement?.feature || "Feature"}
                </th>

                <th className="p-3 text-start sm:p-4">
                  {t?.featureManagement?.category || "Category"}
                </th>

                <th className="p-3 text-center sm:p-4">
                  {t?.featureManagement?.status || "Status"}
                </th>

                <th className="p-3 text-center sm:p-4">
                  {t?.featureManagement?.actionsLabel || "Actions"}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {filteredFeatures.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="p-8 text-center text-xs text-slate-500 dark:text-slate-400"
                  >
                    {t?.featureManagement?.noResults ||
                      "No features found matching your criteria."}
                  </td>
                </tr>
              ) : (
                filteredFeatures.map((feature) => (
                  <tr
                    key={feature.id}
                    className="transition-colors hover:bg-slate-50/50 dark:hover:bg-white/[0.02]"
                  >
                    <td className="max-w-[280px] p-3 text-start sm:p-4">
                      <div className="break-words font-bold text-slate-900 dark:text-white">
                        {getFeatureTitle(feature)}
                      </div>

                      <div className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                        {getLocalizedText(feature.description)}
                      </div>
                    </td>

                    <td className="p-3 text-start font-medium text-slate-600 dark:text-slate-300 sm:p-4">
                      <span className="inline-flex max-w-full break-words rounded-xl border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-bold dark:border-white/10 dark:bg-white/5">
                        {feature.category}
                      </span>
                    </td>

                    <td className="p-3 text-center sm:p-4">
                      <div className="flex items-center justify-center gap-3">
                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                            feature.enabled
                              ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                              : "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
                          }`}
                        >
                          {getFeatureStatus(feature)}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleFeature(feature.id)}
                          aria-label={
                            feature.enabled
                              ? "Disable feature"
                              : "Enable feature"
                          }
                          className="relative inline-flex shrink-0 cursor-pointer items-center"
                        >
                          <input
                            type="checkbox"
                            checked={feature.enabled}
                            readOnly
                            className="peer sr-only"
                          />

                          <div className="relative h-5 w-9 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full dark:bg-slate-700" />
                        </button>
                      </div>
                    </td>

                    <td className="p-3 text-center sm:p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(feature)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white active:scale-95 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(feature)}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition-colors hover:bg-rose-500 hover:text-white active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500 dark:hover:text-white"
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

      {/* Add / Edit Modal */}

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