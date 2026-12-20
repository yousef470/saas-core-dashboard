import useTheme from "../../../hooks/useTheme";

export default function SectionTitle({
  badge,
  title,
  subtitle,
}) {
  const { lang } = useTheme();

  return (
    <div
      className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 lg:mb-20"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {badge && (
        <span
          className="
            mb-4
            inline-flex
            rounded-full
            border
            border-indigo-500/20
            bg-indigo-500/10
            px-3
            py-1.5
            text-xs
            font-medium
            text-indigo-600
            dark:text-indigo-300
            sm:mb-6
            sm:px-4
            sm:py-2
            sm:text-sm
          "
        >
          {badge}
        </span>
      )}

      <h2
        className="
          break-words
          text-3xl
          font-black
          leading-tight
          text-slate-900
          sm:text-4xl
          lg:text-5xl
          dark:text-white
        "
      >
        {title}
      </h2>

      <p
        className="
          mx-auto
          mt-4
          max-w-2xl
          text-sm
          leading-6
          text-slate-600
          sm:mt-5
          sm:text-base
          sm:leading-7
          lg:mt-6
          lg:text-lg
          lg:leading-8
          dark:text-slate-400
        "
      >
        {subtitle}
      </p>
    </div>
  );
}