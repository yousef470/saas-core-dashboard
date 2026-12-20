import { useState } from "react";
import {
  X,
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
} from "lucide-react";

const ICON_COMPONENTS = {
  Atom,
  Zap,
  Palette,
  BarChart3,
  Database,
  CreditCard,
};

export default function EditIntegrationModal({
  integration,
  onClose,
  onSubmit,
  t,
  icons,
}) {
  if (!integration) {
    return null;
  }

  return (
    <EditIntegrationForm
      key={integration.id}
      integration={integration}
      onClose={onClose}
      onSubmit={onSubmit}
      t={t}
      icons={icons}
    />
  );
}

function EditIntegrationForm({
  integration,
  onClose,
  onSubmit,
  t,
  icons,
}) {
  const [form, setForm] = useState(() => ({
    icon: integration.icon || "Atom",

    title: {
      en: integration.title?.en || "",
      ar: integration.title?.ar || "",
    },

    desc: {
      en: integration.desc?.en || "",
      ar: integration.desc?.ar || "",
    },

    badge: {
      en: integration.badge?.en || "",
      ar: integration.badge?.ar || "",
    },

    enabled:
      typeof integration.enabled === "boolean"
        ? integration.enabled
        : true,
  }));

  const updateField = (section, language, value) => {
    setForm((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [language]: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(integration.id, form);
  };

  return (
    <div className="fixed inset-0 z-[9999]">
      {/* Full Screen Blur */}
      <div
        className="
          absolute
          inset-0
          bg-slate-950/50
          backdrop-blur-md
        "
        onMouseDown={onClose}
      />

      {/* Modal Container */}
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          overflow-y-auto
          overscroll-contain
          p-2
          sm:p-4
        "
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Modal */}
        <div
          className="
            relative
            flex
            max-h-[95dvh]
            w-full
            max-w-3xl
            min-w-0
            flex-col
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-2xl
            sm:max-h-[90vh]
            sm:rounded-3xl
            dark:border-white/10
            dark:bg-[#111827]
          "
        >
          {/* Header */}
          <div
            className="
              flex
              shrink-0
              items-start
              justify-between
              gap-3
              border-b
              border-slate-200
              px-4
              py-4
              sm:px-6
              sm:py-5
              dark:border-white/10
            "
          >
            <div className="min-w-0">
              <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                {t.integrationsPage.edit || "Edit Integration"}
              </h2>

              <p className="mt-1 break-words text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                {integration.title?.en ||
                  integration.title?.ar ||
                  t.integrationsPage.newIntegration}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-xl
                text-slate-500
                transition
                hover:bg-slate-100
                hover:text-slate-700
                sm:h-10
                sm:w-10
                dark:hover:bg-white/5
                dark:hover:text-white
              "
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="min-h-0 overflow-y-auto overscroll-contain"
          >
            <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
              {/* Title */}
              <LanguageFields
                label={t.integrationsPage.titleLabel}
                englishLabel={t.integrationsPage.english}
                arabicLabel={t.integrationsPage.arabic}
                englishValue={form.title.en}
                arabicValue={form.title.ar}
                onEnglishChange={(value) =>
                  updateField("title", "en", value)
                }
                onArabicChange={(value) =>
                  updateField("title", "ar", value)
                }
                englishPlaceholder={
                  t.integrationsPage.titlePlaceholder
                }
                arabicPlaceholder={
                  t.integrationsPage.titleArabicPlaceholder
                }
              />

              {/* Icon */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t.integrationsPage.icon}
                </label>

                <div className="relative">
                  <select
                    value={form.icon}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        icon: e.target.value,
                      }))
                    }
                    className="
                      w-full
                      appearance-none
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50/70
                      px-4
                      py-3
                      pr-10
                      text-sm
                      text-slate-900
                      outline-none
                      transition
                      focus:border-indigo-500
                      focus:bg-white
                      focus:ring-4
                      focus:ring-indigo-500/10
                      dark:border-white/10
                      dark:bg-[#0f172a]
                      dark:text-white
                      dark:focus:border-indigo-500
                    "
                  >
                    {icons.map((icon) => (
                      <option
                        key={icon}
                        value={icon}
                        className="bg-white text-slate-900 dark:bg-[#0f172a] dark:text-white"
                      >
                        {icon}
                      </option>
                    ))}
                  </select>

                  {(() => {
                    const Icon =
                      ICON_COMPONENTS[form.icon] || Atom;

                    return (
                      <Icon
                        size={18}
                        className="
                          pointer-events-none
                          absolute
                          right-4
                          top-1/2
                          -translate-y-1/2
                          text-indigo-500
                        "
                      />
                    );
                  })()}
                </div>
              </div>

              {/* Description */}
              <LanguageTextareas
                label={t.integrationsPage.description}
                englishLabel={t.integrationsPage.english}
                arabicLabel={t.integrationsPage.arabic}
                englishValue={form.desc.en}
                arabicValue={form.desc.ar}
                onEnglishChange={(value) =>
                  updateField("desc", "en", value)
                }
                onArabicChange={(value) =>
                  updateField("desc", "ar", value)
                }
                englishPlaceholder={
                  t.integrationsPage.descriptionPlaceholder
                }
                arabicPlaceholder={
                  t.integrationsPage.descriptionArabicPlaceholder
                }
              />

              {/* Badge */}
              <LanguageFields
                label={t.integrationsPage.badge}
                englishLabel={t.integrationsPage.english}
                arabicLabel={t.integrationsPage.arabic}
                englishValue={form.badge.en}
                arabicValue={form.badge.ar}
                onEnglishChange={(value) =>
                  updateField("badge", "en", value)
                }
                onArabicChange={(value) =>
                  updateField("badge", "ar", value)
                }
                englishPlaceholder={
                  t.integrationsPage.badgePlaceholder
                }
                arabicPlaceholder={
                  t.integrationsPage.badgeArabicPlaceholder
                }
              />

              {/* Enabled */}
              <label
                className="
                  flex
                  min-w-0
                  cursor-pointer
                  items-center
                  justify-between
                  gap-3
                  rounded-2xl
                  border
                  border-slate-200
                  bg-slate-50/70
                  px-3
                  py-3
                  sm:px-4
                  sm:py-4
                  dark:border-white/10
                  dark:bg-[#0f172a]
                "
              >
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold text-slate-800 dark:text-white">
                    {t.integrationsPage.active}
                  </p>

                  <p className="mt-1 break-words text-xs text-slate-500 dark:text-slate-400">
                    {form.enabled
                      ? t.integrationsPage.visible
                      : t.integrationsPage.hidden}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={form.enabled}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      enabled: e.target.checked,
                    }))
                  }
                  className="
                    h-5
                    w-5
                    shrink-0
                    rounded
                    border-slate-300
                    accent-indigo-600
                    focus:ring-0
                    dark:border-white/20
                  "
                />
              </label>
            </div>

            {/* Footer */}
            <div
              className="
                flex
                shrink-0
                flex-col-reverse
                gap-2
                border-t
                border-slate-200
                bg-slate-50/70
                px-4
                py-3
                sm:flex-row
                sm:justify-end
                sm:gap-3
                sm:px-6
                sm:py-4
                dark:border-white/10
                dark:bg-[#0f172a]/50
              "
            >
              <button
                type="button"
                onClick={onClose}
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-slate-700
                  transition
                  hover:bg-slate-100
                  sm:w-auto
                  dark:border-white/10
                  dark:bg-[#111827]
                  dark:text-slate-300
                  dark:hover:bg-white/5
                "
              >
                {t.integrationsPage.cancel || "Cancel"}
              </button>

              <button
                type="submit"
                className="
                  w-full
                  rounded-xl
                  bg-indigo-600
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-indigo-500/20
                  transition
                  hover:bg-indigo-500
                  active:scale-[0.98]
                  sm:w-auto
                "
              >
                {t.integrationsPage.saveChanges || "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function LanguageFields({
  label,
  englishLabel,
  arabicLabel,
  englishValue,
  arabicValue,
  onEnglishChange,
  onArabicChange,
  englishPlaceholder,
  arabicPlaceholder,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <Field
          label={englishLabel}
          value={englishValue}
          onChange={onEnglishChange}
          placeholder={englishPlaceholder}
          dir="ltr"
        />

        <Field
          label={arabicLabel}
          value={arabicValue}
          onChange={onArabicChange}
          placeholder={arabicPlaceholder}
          dir="rtl"
        />
      </div>
    </div>
  );
}

function LanguageTextareas({
  label,
  englishLabel,
  arabicLabel,
  englishValue,
  arabicValue,
  onEnglishChange,
  onArabicChange,
  englishPlaceholder,
  arabicPlaceholder,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <TextareaField
          label={englishLabel}
          value={englishValue}
          onChange={onEnglishChange}
          placeholder={englishPlaceholder}
          dir="ltr"
        />

        <TextareaField
          label={arabicLabel}
          value={arabicValue}
          onChange={onArabicChange}
          placeholder={arabicPlaceholder}
          dir="rtl"
        />
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  dir,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </label>

      <input
        dir={dir}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="
          w-full
          min-w-0
          rounded-xl
          border
          border-slate-200
          bg-slate-50/70
          px-3
          py-3
          text-sm
          text-slate-900
          placeholder-slate-400
          outline-none
          transition
          focus:border-indigo-500
          focus:bg-white
          focus:ring-4
          focus:ring-indigo-500/10
          sm:px-4
          dark:border-white/10
          dark:bg-[#0f172a]
          dark:text-white
          dark:placeholder-slate-500
          dark:focus:border-indigo-500
        "
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
  dir,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </label>

      <textarea
        dir={dir}
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="
          w-full
          min-w-0
          resize-none
          rounded-xl
          border
          border-slate-200
          bg-slate-50/70
          px-3
          py-3
          text-sm
          leading-6
          text-slate-900
          placeholder-slate-400
          outline-none
          transition
          focus:border-indigo-500
          focus:bg-white
          focus:ring-4
          focus:ring-indigo-500/10
          sm:px-4
          dark:border-white/10
          dark:bg-[#0f172a]
          dark:text-white
          dark:placeholder-slate-500
          dark:focus:border-indigo-500
        "
      />
    </div>
  );
}