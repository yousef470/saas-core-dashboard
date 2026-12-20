import { Eye, EyeOff } from "lucide-react";

export function PasswordInput({
  value,
  onChange,
  placeholder,
  visible,
  setVisible,
  isArabic,
}) {
  return (
    <div className="relative w-full min-w-0">
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        dir={isArabic ? "rtl" : "ltr"}
        className={`
          h-12
          w-full
          min-w-0
          rounded-2xl
          text-sm
          outline-none
          transition-all
          duration-200
          focus:ring-4
          focus:ring-indigo-500/10
          ${isArabic ? "pl-11 pr-4" : "pl-4 pr-11"}
        `}
        style={{
          backgroundColor: "var(--bg-main)",
          color: "var(--text-main)",
          border:
            "1px solid color-mix(in srgb, var(--border-color) 55%, transparent)",
        }}
      />

      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={
          visible
            ? isArabic
              ? "إخفاء كلمة المرور"
              : "Hide password"
            : isArabic
              ? "إظهار كلمة المرور"
              : "Show password"
        }
        className={`
          absolute
          top-1/2
          -translate-y-1/2
          rounded-lg
          p-1.5
          transition-all
          hover:bg-slate-100
          dark:hover:bg-slate-800
          ${isArabic ? "left-3" : "right-3"}
        `}
        style={{
          color: "var(--text-muted)",
        }}
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}

export function SectionIcon({ icon: Icon }) {
  return (
    <div
      className="
        flex
        h-10
        w-10
        shrink-0
        items-center
        justify-center
        rounded-2xl
        sm:h-11
        sm:w-11
      "
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 14%, transparent), color-mix(in srgb, #8b5cf6 10%, transparent))",
        color: "var(--primary-color)",
      }}
    >
      <Icon size={19} strokeWidth={2} />
    </div>
  );
}

export function SectionHeader({ icon, title, description }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <SectionIcon icon={icon} />

      <div className="min-w-0 flex-1">
        <h2
          className="text-sm font-semibold tracking-tight sm:text-base"
          style={{
            color: "var(--text-main)",
          }}
        >
          {title}
        </h2>

        <p
          className="mt-1 text-xs leading-5 sm:text-[13px]"
          style={{
            color: "var(--text-muted)",
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export function FieldLabel({ children }) {
  return (
    <label
      className="mb-2.5 block text-xs font-semibold sm:text-[13px]"
      style={{
        color: "var(--text-main)",
      }}
    >
      {children}
    </label>
  );
}

export function InputWrapper({ icon: Icon, children, isArabic }) {
  return (
    <div className="relative min-w-0">
      <div
        className={`
          pointer-events-none
          absolute
          top-1/2
          z-10
          -translate-y-1/2
          ${isArabic ? "right-3.5" : "left-3.5"}
        `}
        style={{
          color: "var(--text-muted)",
        }}
      >
        <Icon size={17} strokeWidth={1.8} />
      </div>

      {children}
    </div>
  );
}

export function FeedbackMessage({ message, success }) {
  if (!message) return null;

  return (
    <div
      className={`
        flex
        min-w-0
        items-start
        gap-2.5
        rounded-2xl
        px-4
        py-3
        text-xs
        leading-5
        sm:text-sm
        ${
          success
            ? "bg-emerald-500/10 text-emerald-500"
            : "bg-red-500/10 text-red-500"
        }
      `}
      role="status"
    >
      {success ? (
        <CheckIcon />
      ) : (
        <AlertIcon />
      )}

      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

export function PrimaryButton({ icon: Icon, children, type = "submit" }) {
  return (
    <button
      type={type}
      className="
        flex
        min-h-11
        w-full
        items-center
        justify-center
        gap-2
        rounded-xl
        bg-gradient-to-r
        from-indigo-600
        to-violet-600
        px-5
        py-2.5
        text-sm
        font-semibold
        text-white
        shadow-lg
        shadow-indigo-600/15
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:shadow-xl
        hover:shadow-indigo-600/20
        active:translate-y-0
        sm:w-auto
      "
    >
      {Icon && <Icon size={16} />}
      <span>{children}</span>
    </button>
  );
}