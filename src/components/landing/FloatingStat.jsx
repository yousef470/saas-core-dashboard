export default function FloatingStat({
  title,
  value,
  color = "text-indigo-400",
  className = "",
}) {
  return (
    <div
      className={`
        absolute
        bg-[#111827]/90
        backdrop-blur-xl
        border
        border-white/10
        rounded-2xl
        p-4
        shadow-xl
        ${className}
      `}
    >
      <p className="text-xs text-slate-400 mb-1">
        {title}
      </p>

      <h3 className={`text-2xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  );
}