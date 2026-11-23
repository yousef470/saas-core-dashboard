import useTheme from "../../../hooks/useTheme";

export default function SectionTitle({
  badge,
  title,
  subtitle,
}) {
  const { lang } = useTheme();

  return (
    <div
      className="mx-auto mb-20 max-w-3xl text-center"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {badge && (
        <span
          className="
            mb-6
            inline-flex
            rounded-full
            border
            border-indigo-500/20
            bg-indigo-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-indigo-600
            dark:text-indigo-300
          "
        >
          {badge}
        </span>
      )}

      <h2
        className="
          text-5xl
          font-black
          leading-tight
          text-slate-900
          dark:text-white
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-6
          text-lg
          leading-8
          text-slate-600
          dark:text-slate-400
        "
      >
        {subtitle}
      </p>
    </div>
  );
}