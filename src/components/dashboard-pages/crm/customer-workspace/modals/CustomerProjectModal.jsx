import { Check, X } from "lucide-react";

export default function CustomerProjectModal({
  show,
  customer,
  lang,
  editingProject,
  projectForm,
  setProjectForm,
  onClose,
  onSubmit,
}) {
  if (!show) return null;

  const isArabic = lang === "ar";

  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        overflow-y-auto
        p-3 sm:p-4 lg:p-6
        bg-slate-950/50
        dark:bg-black/65
        backdrop-blur-[2px]
      "
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="
          my-auto
          w-full max-w-2xl min-w-0
          max-h-[calc(100dvh-1.5rem)]
          sm:max-h-[90vh]
          overflow-y-auto
          overscroll-contain
          rounded-2xl sm:rounded-3xl
          border border-slate-200/80
          dark:border-slate-700/70
          bg-white
          dark:bg-slate-900
          shadow-[0_24px_80px_rgba(15,23,42,0.20)]
          dark:shadow-[0_24px_80px_rgba(0,0,0,0.45)]
          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {/* Header */}
        <div
          className="
            sticky top-0 z-10
            flex items-center justify-between
            gap-3 sm:gap-4
            px-4 sm:px-6
            py-4 sm:py-5
            border-b
            border-slate-200/80
            dark:border-slate-800
            bg-white/95
            dark:bg-slate-900/95
            backdrop-blur-md
          "
        >
          <div className="min-w-0">
            <h2
              className="
                text-base sm:text-lg
                font-semibold
                text-slate-900
                dark:text-white
                break-words
              "
            >
              {editingProject
                ? isArabic
                  ? "تعديل المشروع"
                  : "Edit Project"
                : isArabic
                  ? "إضافة مشروع"
                  : "Add Project"}
            </h2>

            <p
              className="
                mt-1
                text-xs sm:text-sm
                text-slate-500
                dark:text-slate-400
                break-words
              "
            >
              {customer.name}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isArabic ? "إغلاق" : "Close"}
            className="
              shrink-0
              w-9 h-9
              rounded-xl
              flex items-center justify-center
              text-slate-500
              dark:text-slate-400
              bg-transparent
              hover:bg-slate-100
              dark:hover:bg-slate-800
              hover:text-slate-700
              dark:hover:text-slate-200
              transition-all duration-200
              focus:outline-none
              focus:ring-2
              focus:ring-indigo-500/20
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={onSubmit}
          className="
            p-4 sm:p-5 lg:p-6
            space-y-4 sm:space-y-5
          "
        >
          {/* Project Name */}
          <div className="min-w-0">
            <label
              className="
                block
                mb-2
                text-sm
                font-medium
                text-slate-700
                dark:text-slate-300
              "
            >
              {isArabic ? "اسم المشروع" : "Project Name"}
            </label>

            <input
              type="text"
              value={projectForm.name}
              onChange={(e) =>
                setProjectForm({
                  ...projectForm,
                  name: e.target.value,
                })
              }
              required
              placeholder={
                isArabic
                  ? "مثال: تصميم الموقع الإلكتروني"
                  : "e.g. Website Design"
              }
              className="
                w-full min-w-0 h-11
                px-3 sm:px-4
                rounded-xl
                border
                border-slate-200
                dark:border-slate-700
                bg-slate-50
                dark:bg-slate-800/70
                text-sm
                text-slate-900
                dark:text-white
                placeholder:text-slate-400
                dark:placeholder:text-slate-500
                outline-none
                transition-all duration-200
                focus:bg-white
                dark:focus:bg-slate-800
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
              "
            />
          </div>

          {/* Description */}
          <div className="min-w-0">
            <label
              className="
                block
                mb-2
                text-sm
                font-medium
                text-slate-700
                dark:text-slate-300
              "
            >
              {isArabic ? "الوصف" : "Description"}
            </label>

            <textarea
              value={projectForm.description}
              onChange={(e) =>
                setProjectForm({
                  ...projectForm,
                  description: e.target.value,
                })
              }
              rows={3}
              placeholder={
                isArabic
                  ? "وصف مختصر للمشروع"
                  : "Short project description"
              }
              className="
                w-full min-w-0
                px-3 sm:px-4 py-3
                rounded-xl
                border
                border-slate-200
                dark:border-slate-700
                bg-slate-50
                dark:bg-slate-800/70
                text-sm
                text-slate-900
                dark:text-white
                placeholder:text-slate-400
                dark:placeholder:text-slate-500
                outline-none
                resize-none
                transition-all duration-200
                focus:bg-white
                dark:focus:bg-slate-800
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
              "
            />
          </div>

          {/* Status + Progress */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
            {/* Status */}
            <div className="min-w-0">
              <label
                className="
                  block
                  mb-2
                  text-sm
                  font-medium
                  text-slate-700
                  dark:text-slate-300
                "
              >
                {isArabic ? "الحالة" : "Status"}
              </label>

              <select
                value={projectForm.status}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    status: e.target.value,
                  })
                }
                className="
                  w-full min-w-0 h-11
                  px-3 sm:px-4
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  bg-slate-50
                  dark:bg-slate-800/70
                  text-sm
                  text-slate-900
                  dark:text-white
                  outline-none
                  transition-all duration-200
                  focus:bg-white
                  dark:focus:bg-slate-800
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                "
              >
                <option value="active">
                  {isArabic ? "نشط" : "Active"}
                </option>

                <option value="pending">
                  {isArabic ? "معلق" : "Pending"}
                </option>

                <option value="completed">
                  {isArabic ? "مكتمل" : "Completed"}
                </option>

                <option value="on_hold">
                  {isArabic ? "متوقف مؤقتًا" : "On Hold"}
                </option>
              </select>
            </div>

            {/* Progress */}
            <div className="min-w-0">
              <label
                className="
                  block
                  mb-2
                  text-sm
                  font-medium
                  text-slate-700
                  dark:text-slate-300
                "
              >
                {isArabic ? "نسبة التقدم" : "Progress"}
              </label>

              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={projectForm.progress}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      progress: e.target.value,
                    })
                  }
                  placeholder="0"
                  className={`
                    w-full min-w-0 h-11
                    px-3 sm:px-4
                    ${isArabic ? "pl-12" : "pr-12"}
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-slate-50
                    dark:bg-slate-800/70
                    text-sm
                    text-slate-900
                    dark:text-white
                    placeholder:text-slate-400
                    dark:placeholder:text-slate-500
                    outline-none
                    transition-all duration-200
                    focus:bg-white
                    dark:focus:bg-slate-800
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-500/10
                  `}
                />

                <span
                  className={`
                    absolute
                    top-1/2
                    -translate-y-1/2
                    text-sm
                    text-slate-400
                    dark:text-slate-500
                    ${isArabic ? "left-4" : "right-4"}
                  `}
                >
                  %
                </span>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
            {/* Start Date */}
            <div className="min-w-0">
              <label
                className="
                  block
                  mb-2
                  text-sm
                  font-medium
                  text-slate-700
                  dark:text-slate-300
                "
              >
                {isArabic ? "تاريخ البداية" : "Start Date"}
              </label>

              <input
                type="date"
                value={projectForm.startDate}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    startDate: e.target.value,
                  })
                }
                className="
                  w-full min-w-0 h-11
                  px-2 sm:px-4
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  bg-slate-50
                  dark:bg-slate-800/70
                  text-sm
                  text-slate-900
                  dark:text-white
                  outline-none
                  transition-all duration-200
                  focus:bg-white
                  dark:focus:bg-slate-800
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                "
              />
            </div>

            {/* End Date */}
            <div className="min-w-0">
              <label
                className="
                  block
                  mb-2
                  text-sm
                  font-medium
                  text-slate-700
                  dark:text-slate-300
                "
              >
                {isArabic ? "تاريخ النهاية" : "End Date"}
              </label>

              <input
                type="date"
                value={projectForm.endDate}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    endDate: e.target.value,
                  })
                }
                className="
                  w-full min-w-0 h-11
                  px-2 sm:px-4
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  bg-slate-50
                  dark:bg-slate-800/70
                  text-sm
                  text-slate-900
                  dark:text-white
                  outline-none
                  transition-all duration-200
                  focus:bg-white
                  dark:focus:bg-slate-800
                  focus:border-indigo-500
                  focus:ring-4
                  focus:ring-indigo-500/10
                "
              />
            </div>
          </div>

          {/* Notes */}
          <div className="min-w-0">
            <label
              className="
                block
                mb-2
                text-sm
                font-medium
                text-slate-700
                dark:text-slate-300
              "
            >
              {isArabic ? "ملاحظات" : "Notes"}
            </label>

            <textarea
              value={projectForm.notes}
              onChange={(e) =>
                setProjectForm({
                  ...projectForm,
                  notes: e.target.value,
                })
              }
              rows={3}
              placeholder={
                isArabic
                  ? "ملاحظات إضافية"
                  : "Additional notes"
              }
              className="
                w-full min-w-0
                px-3 sm:px-4 py-3
                rounded-xl
                border
                border-slate-200
                dark:border-slate-700
                bg-slate-50
                dark:bg-slate-800/70
                text-sm
                text-slate-900
                dark:text-white
                placeholder:text-slate-400
                dark:placeholder:text-slate-500
                outline-none
                resize-none
                transition-all duration-200
                focus:bg-white
                dark:focus:bg-slate-800
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-500/10
              "
            />
          </div>

          {/* Actions */}
          <div
            className="
              flex
              flex-col-reverse
              min-[420px]:flex-row
              justify-end
              gap-3
              pt-2
            "
          >
            <button
              type="button"
              onClick={onClose}
              className="
                w-full min-[420px]:w-auto
                h-11
                px-5
                rounded-xl
                border
                border-slate-200
                dark:border-slate-700
                bg-white
                dark:bg-slate-900
                text-sm
                font-medium
                text-slate-600
                dark:text-slate-300
                hover:bg-slate-50
                dark:hover:bg-slate-800
                hover:border-slate-300
                dark:hover:border-slate-600
                transition-all duration-200
                focus:outline-none
                focus:ring-2
                focus:ring-slate-500/10
              "
            >
              {isArabic ? "إلغاء" : "Cancel"}
            </button>

            <button
              type="submit"
              className="
                w-full min-[420px]:w-auto
                inline-flex
                items-center
                justify-center
                gap-2
                h-11
                px-5
                rounded-xl
                bg-indigo-600
                hover:bg-indigo-700
                active:bg-indigo-800
                text-white
                text-sm
                font-medium
                shadow-sm
                shadow-indigo-500/20
                transition-all duration-200
                focus:outline-none
                focus:ring-4
                focus:ring-indigo-500/20
              "
            >
              <Check size={16} />

              {editingProject
                ? isArabic
                  ? "حفظ التعديلات"
                  : "Save Changes"
                : isArabic
                  ? "إضافة المشروع"
                  : "Add Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}