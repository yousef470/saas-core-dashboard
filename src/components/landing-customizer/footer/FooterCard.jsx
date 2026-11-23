import useFooter from "../../../hooks/useFooter";
import useTheme from "../../../hooks/useTheme";

export default function FooterCard({ footer }) {
  const { updateFooter } = useFooter();
  const { t } = useTheme();

  const handleTextChange = (field, language, value) => {
    updateFooter({
      [field]: {
        ...footer[field],
        [language]: value,
      },
    });
  };

  const handleSocialChange = (e) => {
    updateFooter({
      social: {
        ...footer.social,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleColumnTitleChange = (columnId, language, value) => {
    const columns = footer.columns.map((column) =>
      column.id === columnId
        ? {
            ...column,
            title: {
              ...column.title,
              [language]: value,
            },
          }
        : column
    );

    updateFooter({ columns });
  };

  const handleLinkLabelChange = (columnId, linkIndex, language, value) => {
    const columns = footer.columns.map((column) =>
      column.id === columnId
        ? {
            ...column,
            links: column.links.map((link, index) =>
              index === linkIndex
                ? {
                    ...link,
                    label: {
                      ...link.label,
                      [language]: value,
                    },
                  }
                : link
            ),
          }
        : column
    );

    updateFooter({ columns });
  };

  const handleLinkChange = (columnId, linkIndex, value) => {
    const columns = footer.columns.map((column) =>
      column.id === columnId
        ? {
            ...column,
            links: column.links.map((link, index) =>
              index === linkIndex
                ? {
                    ...link,
                    href: value,
                  }
                : link
            ),
          }
        : column
    );

    updateFooter({ columns });
  };

  const handleLegalChange = (field, language, value) => {
    updateFooter({
      legal: {
        ...footer.legal,
        [field]: {
          ...footer.legal[field],
          [language]: value,
        },
      },
    });
  };

  return (
    <div className="
      overflow-hidden
      rounded-3xl
      border
      border-slate-200/80
      bg-white
      shadow-xl
      shadow-slate-200/50
      transition-all
      duration-300
      dark:border-white/10
      dark:bg-[#111827]
      dark:shadow-none
    ">
      {/* Header */}
      <div className="
        flex
        items-center
        justify-between
        border-b
        border-slate-200
        bg-slate-50
        px-6
        py-5
        dark:border-white/10
        dark:bg-[#1e293b]/50
      ">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.footerManagement.title}
        </h2>

        <label className="
          flex
          cursor-pointer
          items-center
          gap-3
          rounded-xl
          border
          border-slate-200
          bg-white
          px-3.5
          py-2
          shadow-sm
          transition
          hover:border-slate-300
          dark:border-white/5
          dark:bg-[#0f172a]
          dark:hover:border-white/10
        ">
          <span className={`text-xs font-semibold ${
            footer.enabled ? "text-emerald-500 dark:text-emerald-400" : "text-slate-500"
          }`}>
            {footer.enabled
              ? t.footerManagement.active
              : t.footerManagement.hidden}
          </span>

          <input
            type="checkbox"
            checked={footer.enabled}
            onChange={(e) =>
              updateFooter({
                enabled: e.target.checked,
              })
            }
            className="
              h-4
              w-4
              rounded
              border-slate-300
              bg-white
              accent-indigo-600
              focus:ring-0
              focus:ring-offset-0
              dark:border-white/20
              dark:bg-[#111827]
            "
          />
        </label>
      </div>

      <div className="space-y-6 p-6">
        {/* Brand Name */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.brandName} — English
            </label>
            <input
              value={footer.brandName?.en || ""}
              onChange={(e) =>
                handleTextChange("brandName", "en", e.target.value)
              }
              dir="ltr"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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

          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.brandName} — العربية
            </label>
            <input
              value={footer.brandName?.ar || ""}
              onChange={(e) =>
                handleTextChange("brandName", "ar", e.target.value)
              }
              dir="rtl"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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
        </div>

        {/* Description */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.description} — English
            </label>
            <textarea
              rows={4}
              value={footer.description?.en || ""}
              onChange={(e) =>
                handleTextChange("description", "en", e.target.value)
              }
              dir="ltr"
              className="
                w-full
                resize-none
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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

          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.description} — العربية
            </label>
            <textarea
              rows={4}
              value={footer.description?.ar || ""}
              onChange={(e) =>
                handleTextChange("description", "ar", e.target.value)
              }
              dir="rtl"
              className="
                w-full
                resize-none
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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
        </div>

        {/* Copyright */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.copyright} — English
            </label>
            <input
              value={footer.copyright?.en || ""}
              onChange={(e) =>
                handleTextChange("copyright", "en", e.target.value)
              }
              dir="ltr"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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

          <div>
            <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerManagement.copyright} — العربية
            </label>
            <input
              value={footer.copyright?.ar || ""}
              onChange={(e) =>
                handleTextChange("copyright", "ar", e.target.value)
              }
              dir="rtl"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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
        </div>

        {/* Social Links */}
        <div className="border-t border-slate-200 pt-6 dark:border-white/10">
          <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
            {t.footerManagement.socialLinks}
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <input
              name="github"
              value={footer.social?.github || ""}
              onChange={handleSocialChange}
              placeholder="GitHub URL"
              dir="ltr"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
                dark:border-white/10
                dark:bg-[#0f172a]
                dark:text-white
                dark:placeholder-slate-500
                dark:focus:border-indigo-500
              "
            />

            <input
              name="twitter"
              value={footer.social?.twitter || ""}
              onChange={handleSocialChange}
              placeholder="X / Twitter URL"
              dir="ltr"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
                dark:border-white/10
                dark:bg-[#0f172a]
                dark:text-white
                dark:placeholder-slate-500
                dark:focus:border-indigo-500
              "
            />

            <input
              name="linkedin"
              value={footer.social?.linkedin || ""}
              onChange={handleSocialChange}
              placeholder="LinkedIn URL"
              dir="ltr"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                text-slate-900
                placeholder-slate-400
                outline-none
                transition
                focus:border-indigo-500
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
        </div>

        {/* Footer Columns */}
        <div className="border-t border-slate-200 pt-6 dark:border-white/10">
          <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
            {t.footerManagement.columns}
          </h3>

          <div className="space-y-5">
            {footer.columns?.map((column) => (
              <div
                key={column.id}
                className="
                  space-y-4
                  rounded-2xl
                  border
                  border-slate-200
                  bg-slate-50/50
                  p-5
                  dark:border-white/10
                  dark:bg-[#0f172a]
                "
              >
                {/* Column Title */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.footerManagement.columnTitle} — English
                    </label>
                    <input
                      value={column.title?.en || ""}
                      onChange={(e) =>
                        handleColumnTitleChange(
                          column.id,
                          "en",
                          e.target.value
                        )
                      }
                      dir="ltr"
                      className="
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-4
                        py-3
                        text-sm
                        text-slate-900
                        placeholder-slate-400
                        outline-none
                        transition
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-500/10
                        dark:border-white/10
                        dark:bg-[#111827]
                        dark:text-white
                        dark:placeholder-slate-500
                        dark:focus:border-indigo-500
                      "
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.footerManagement.columnTitle} — العربية
                    </label>
                    <input
                      value={column.title?.ar || ""}
                      onChange={(e) =>
                        handleColumnTitleChange(
                          column.id,
                          "ar",
                          e.target.value
                        )
                      }
                      dir="rtl"
                      className="
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-4
                        py-3
                        text-sm
                        text-slate-900
                        placeholder-slate-400
                        outline-none
                        transition
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-500/10
                        dark:border-white/10
                        dark:bg-[#111827]
                        dark:text-white
                        dark:placeholder-slate-500
                        dark:focus:border-indigo-500
                      "
                    />
                  </div>
                </div>

                {/* Column Links */}
                <div className="mt-4 space-y-3">
                  {column.links?.map((link, index) => (
                    <div
                      key={`${column.id}-${index}`}
                      className="
                        grid
                        gap-3
                        rounded-xl
                        border
                        border-slate-200/60
                        bg-white
                        p-3
                        md:grid-cols-3
                        dark:border-white/5
                        dark:bg-[#111827]/50
                      "
                    >
                      <input
                        value={link.label?.en || ""}
                        onChange={(e) =>
                          handleLinkLabelChange(
                            column.id,
                            index,
                            "en",
                            e.target.value
                          )
                        }
                        placeholder={`${t.footerManagement.linkLabel} (EN)`}
                        dir="ltr"
                        className="
                          rounded-xl
                          border
                          border-slate-200
                          bg-slate-50
                          px-4
                          py-2.5
                          text-sm
                          text-slate-900
                          placeholder-slate-400
                          outline-none
                          transition
                          focus:border-indigo-500
                          focus:ring-4
                          focus:ring-indigo-500/10
                          dark:border-white/10
                          dark:bg-[#111827]
                          dark:text-white
                          dark:placeholder-slate-500
                          dark:focus:border-indigo-500
                        "
                      />

                      <input
                        value={link.label?.ar || ""}
                        onChange={(e) =>
                          handleLinkLabelChange(
                            column.id,
                            index,
                            "ar",
                            e.target.value
                          )
                        }
                        placeholder={`${t.footerManagement.linkLabel} (AR)`}
                        dir="rtl"
                        className="
                          rounded-xl
                          border
                          border-slate-200
                          bg-slate-50
                          px-4
                          py-2.5
                          text-sm
                          text-slate-900
                          placeholder-slate-400
                          outline-none
                          transition
                          focus:border-indigo-500
                          focus:ring-4
                          focus:ring-indigo-500/10
                          dark:border-white/10
                          dark:bg-[#111827]
                          dark:text-white
                          dark:placeholder-slate-500
                          dark:focus:border-indigo-500
                        "
                      />

                      <input
                        value={link.href || ""}
                        onChange={(e) =>
                          handleLinkChange(column.id, index, e.target.value)
                        }
                        placeholder={t.footerManagement.linkUrl}
                        dir="ltr"
                        className="
                          rounded-xl
                          border
                          border-slate-200
                          bg-slate-50
                          px-4
                          py-2.5
                          text-sm
                          text-slate-900
                          placeholder-slate-400
                          outline-none
                          transition
                          focus:border-indigo-500
                          focus:ring-4
                          focus:ring-indigo-500/10
                          dark:border-white/10
                          dark:bg-[#111827]
                          dark:text-white
                          dark:placeholder-slate-500
                          dark:focus:border-indigo-500
                        "
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-slate-200 pt-6 dark:border-white/10">
          <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
            {t.footerManagement.legal}
          </h3>

          <div className="space-y-4">
            {/* Privacy */}
            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={footer.legal?.privacy?.en || ""}
                onChange={(e) =>
                  handleLegalChange("privacy", "en", e.target.value)
                }
                placeholder={`${t.footerManagement.privacy} — English`}
                dir="ltr"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />

              <input
                value={footer.legal?.privacy?.ar || ""}
                onChange={(e) =>
                  handleLegalChange("privacy", "ar", e.target.value)
                }
                placeholder={`${t.footerManagement.privacy} — العربية`}
                dir="rtl"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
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

            {/* Terms */}
            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={footer.legal?.terms?.en || ""}
                onChange={(e) =>
                  handleLegalChange("terms", "en", e.target.value)
                }
                placeholder={`${t.footerManagement.terms} — English`}
                dir="ltr"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />

              <input
                value={footer.legal?.terms?.ar || ""}
                onChange={(e) =>
                  handleLegalChange("terms", "ar", e.target.value)
                }
                placeholder={`${t.footerManagement.terms} — العربية`}
                dir="rtl"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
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

            {/* License */}
            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={footer.legal?.license?.en || ""}
                onChange={(e) =>
                  handleLegalChange("license", "en", e.target.value)
                }
                placeholder={`${t.footerManagement.license} — English`}
                dir="ltr"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                  dark:border-white/10
                  dark:bg-[#0f172a]
                  dark:text-white
                  dark:placeholder-slate-500
                  dark:focus:border-indigo-500
                "
              />

              <input
                value={footer.legal?.license?.ar || ""}
                onChange={(e) =>
                  handleLegalChange("license", "ar", e.target.value)
                }
                placeholder={`${t.footerManagement.license} — العربية`}
                dir="rtl"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-slate-900
                  placeholder-slate-400
                  outline-none
                  transition
                  focus:border-indigo-500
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
          </div>
        </div>
      </div>
    </div>
  );
}