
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
const isOpen = Boolean(integration);

const [form, setForm] = useState(() => {
  if (!integration) {
    return null;
  }

  return {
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
  };
});

if (!isOpen || !form) {
  return null;
}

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
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-slate-950/60
        p-4
        backdrop-blur-sm
      "
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="
          flex
          max-h-[90vh]
          w-full
          max-w-3xl
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-2xl
          dark:border-white/10
          dark:bg-[#111827]
        "
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-slate-200
            px-6
            py-5
            dark:border-white/10
          "
        >
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.integrationsPage.edit || "Edit Integration"}
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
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
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              text-slate-500
              transition
              hover:bg-slate-100
              hover:text-slate-700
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
          className="overflow-y-auto"
        >
          <div className="space-y-6 p-6">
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
            <div>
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
                cursor-pointer
                items-center
                justify-between
                rounded-2xl
                border
                border-slate-200
                bg-slate-50/70
                px-4
                py-4
                dark:border-white/10
                dark:bg-[#0f172a]
              "
            >
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {t.integrationsPage.active}
                </p>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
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
              justify-end
              gap-3
              border-t
              border-slate-200
              bg-slate-50/70
              px-6
              py-4
              dark:border-white/10
              dark:bg-[#0f172a]/50
            "
          >
            <button
              type="button"
              onClick={onClose}
              className="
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
              "
            >
              {t.integrationsPage.saveChanges || "Save Changes"}
            </button>
          </div>
        </form>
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
    <div>
      <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="grid gap-5 lg:grid-cols-2">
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
    <div>
      <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="grid gap-5 lg:grid-cols-2">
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
    <div>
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
          rounded-xl
          border
          border-slate-200
          bg-slate-50/70
          px-4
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
    <div>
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
          resize-none
          rounded-xl
          border
          border-slate-200
          bg-slate-50/70
          px-4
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