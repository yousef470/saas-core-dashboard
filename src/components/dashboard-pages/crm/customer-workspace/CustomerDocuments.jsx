export default function CustomerDocuments({ lang }) {
  const isArabic = lang === "ar";

  return (
    <div
      className="
        w-full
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
      <div
        className="
          flex
          flex-col
          items-center
          justify-center
          min-h-[280px]
          px-6
          py-10
          text-center
        "
      >
        {/* Icon */}
        <div
          className="
            flex
            items-center
            justify-center
            w-14
            h-14
            mb-4
            rounded-2xl
            bg-indigo-50
            dark:bg-indigo-500/10
            text-indigo-600
            dark:text-indigo-400
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h8" />
            <path d="M8 17h5" />
          </svg>
        </div>

        {/* Title */}
        <h2
          className="
            text-base sm:text-lg
            font-semibold
            text-slate-900
            dark:text-white
          "
        >
          {isArabic
            ? "مستندات العميل"
            : "Customer Documents"}
        </h2>

        {/* Description */}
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
            ? "سيتم إضافة إدارة المستندات هنا لاحقًا."
            : "Document management will be added here later."}
        </p>

        {/* Status */}
        <div
          className="
            mt-5
            inline-flex
            items-center
            gap-2
            px-3
            py-1.5
            rounded-full
            bg-slate-100
            dark:bg-slate-800
            text-xs
            font-medium
            text-slate-500
            dark:text-slate-400
          "
        >
          <span
            className="
              w-1.5
              h-1.5
              rounded-full
              bg-slate-400
              dark:bg-slate-500
            "
          />

          {isArabic ? "قريبًا" : "Coming Soon"}
        </div>
      </div>
    </div>
  );
}

