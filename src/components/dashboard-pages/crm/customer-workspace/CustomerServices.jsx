import {
  Package,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

export default function CustomerServices({
  customerServices,
  customerUser,
  lang,
  onAdd,
  onEdit,
  onDelete,
}) {
  const isArabic = lang === "ar";

  return (
    <div
      className="
        w-full
        min-w-0
        rounded-2xl sm:rounded-3xl
        border
        border-slate-200/80
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        shadow-sm
        dark:shadow-none
        overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          px-4 sm:px-6
          py-4 sm:py-5
          border-b
          border-slate-200/80
          dark:border-slate-800
        "
      >
        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-4
            min-w-0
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
              {isArabic ? "خدمات العميل" : "Customer Services"}
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-slate-500
                dark:text-slate-400
                break-words
              "
            >
              {isArabic
                ? "إدارة الخدمات المقدمة لهذا العميل."
                : "Manage services provided to this customer."}
            </p>
          </div>

          {/* Add Service */}
          <button
            type="button"
            onClick={onAdd}
            disabled={!customerUser}
            className="
              w-full sm:w-auto
              inline-flex
              items-center
              justify-center
              gap-2
              min-h-10
              px-4
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              active:bg-indigo-700
              text-white
              text-sm
              font-semibold
              shadow-sm
              hover:shadow
              disabled:opacity-50
              disabled:cursor-not-allowed
              disabled:hover:bg-indigo-600
              transition-all
              duration-200
              shrink-0
            "
          >
            <Plus size={17} />

            {isArabic ? "إضافة خدمة" : "Add Service"}
          </button>
        </div>
      </div>

      {/* Empty State */}
      {customerServices.length === 0 ? (
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            min-h-[240px] sm:min-h-[280px]
            px-4 sm:px-6
            py-8 sm:py-10
            text-center
          "
        >
          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-indigo-50
              dark:bg-indigo-500/10
              text-indigo-600
              dark:text-indigo-400
              flex
              items-center
              justify-center
            "
          >
            <Package size={24} />
          </div>

          <h3
            className="
              mt-4
              font-semibold
              text-slate-900
              dark:text-white
            "
          >
            {isArabic ? "لا توجد خدمات" : "No services yet"}
          </h3>

          <p
            className="
              max-w-md
              mt-2
              text-sm
              leading-6
              text-slate-500
              dark:text-slate-400
            "
          >
            {isArabic
              ? "لم تتم إضافة أي خدمات لهذا العميل حتى الآن."
              : "No services have been added for this customer yet."}
          </p>
        </div>
      ) : (
        <div
          className="
            divide-y
            divide-slate-200/80
            dark:divide-slate-800
          "
        >
          {customerServices.map((service) => (
            <div
              key={service.id}
              className="
                p-4 sm:p-6
                min-w-0
                transition-colors
                hover:bg-slate-50/70
                dark:hover:bg-slate-800/30
              "
            >
              <div
                className="
                  flex
                  flex-col
                  lg:flex-row
                  lg:items-start
                  lg:justify-between
                  gap-4 sm:gap-5
                  min-w-0
                "
              >
                {/* Service Information */}
                <div className="min-w-0 flex-1">
                  {/* Title + Status */}
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <h3
                      className="
                        min-w-0
                        font-semibold
                        text-slate-900
                        dark:text-white
                        break-words
                      "
                    >
                      {service.name}
                    </h3>

                    <span
                      className={`
                        inline-flex
                        items-center
                        px-2.5
                        py-1
                        rounded-full
                        text-xs
                        font-medium
                        border
                        shrink-0
                        ${
                          service.status === "active"
                            ? `
                              bg-emerald-500/10
                              text-emerald-600
                              dark:text-emerald-400
                              border-emerald-500/10
                            `
                            : service.status === "completed"
                              ? `
                                bg-indigo-500/10
                                text-indigo-600
                                dark:text-indigo-400
                                border-indigo-500/10
                              `
                              : service.status === "pending"
                                ? `
                                  bg-amber-500/10
                                  text-amber-600
                                  dark:text-amber-400
                                  border-amber-500/10
                                `
                                : `
                                  bg-slate-500/10
                                  text-slate-500
                                  dark:text-slate-400
                                  border-slate-500/10
                                `
                        }
                      `}
                    >
                      {service.status}
                    </span>
                  </div>

                  {/* Description */}
                  {service.description && (
                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-slate-500
                        dark:text-slate-400
                        whitespace-pre-wrap
                        break-words
                      "
                    >
                      {service.description}
                    </p>
                  )}

                  {/* Price + Dates */}
                  <div
                    className="
                      mt-4 sm:mt-5
                      flex
                      flex-wrap
                      gap-x-6 sm:gap-x-8
                      gap-y-3 sm:gap-y-4
                    "
                  >
                    {/* Price */}
                    <div className="min-w-0">
                      <span
                        className="
                          text-xs
                          font-medium
                          text-slate-400
                          dark:text-slate-500
                        "
                      >
                        {isArabic ? "السعر" : "Price"}
                      </span>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-semibold
                          text-slate-800
                          dark:text-slate-200
                          break-words
                        "
                      >
                        ${Number(service.price || 0)}
                      </p>
                    </div>

                    {/* Start Date */}
                    <div className="min-w-0">
                      <span
                        className="
                          text-xs
                          font-medium
                          text-slate-400
                          dark:text-slate-500
                        "
                      >
                        {isArabic ? "تاريخ البداية" : "Start Date"}
                      </span>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-slate-300
                          break-words
                        "
                      >
                        {service.startDate || "-"}
                      </p>
                    </div>

                    {/* End Date */}
                    <div className="min-w-0">
                      <span
                        className="
                          text-xs
                          font-medium
                          text-slate-400
                          dark:text-slate-500
                        "
                      >
                        {isArabic ? "تاريخ النهاية" : "End Date"}
                      </span>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-slate-300
                          break-words
                        "
                      >
                        {service.endDate || "-"}
                      </p>
                    </div>
                  </div>

                  {/* Notes */}
                  {service.notes && (
                    <div
                      className="
                        mt-4 sm:mt-5
                        min-w-0
                        rounded-2xl
                        border
                        border-slate-200/70
                        dark:border-slate-700/60
                        bg-slate-50
                        dark:bg-slate-800/40
                        px-3 sm:px-4
                        py-3 sm:py-3.5
                      "
                    >
                      <p
                        className="
                          text-xs
                          font-medium
                          text-slate-400
                          dark:text-slate-500
                        "
                      >
                        {isArabic ? "ملاحظات" : "Notes"}
                      </p>

                      <p
                        className="
                          mt-1
                          text-sm
                          leading-6
                          text-slate-600
                          dark:text-slate-300
                          whitespace-pre-wrap
                          break-words
                        "
                      >
                        {service.notes}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    shrink-0
                    self-start
                    lg:self-auto
                  "
                >
                  {/* Edit */}
                  <button
                    type="button"
                    onClick={() => onEdit(service)}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      min-h-9
                      px-3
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
                      transition-all
                      duration-200
                    "
                  >
                    <Pencil size={15} />

                    {isArabic ? "تعديل" : "Edit"}
                  </button>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => onDelete(service.id)}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      w-9
                      h-9
                      rounded-xl
                      border
                      border-transparent
                      text-red-500
                      hover:bg-red-500/10
                      hover:border-red-500/10
                      transition-all
                      duration-200
                    "
                    title={isArabic ? "حذف" : "Delete"}
                    aria-label={isArabic ? "حذف الخدمة" : "Delete service"}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}