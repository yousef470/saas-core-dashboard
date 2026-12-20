import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FaqItem({
  question,
  answer,
  lang = "en",
}) {
  const [open, setOpen] = useState(false);

  const localizedQuestion =
    typeof question === "object"
      ? question?.[lang] ||
        question?.en ||
        question?.ar ||
        ""
      : question || "";

  const localizedAnswer =
    typeof answer === "object"
      ? answer?.[lang] ||
        answer?.en ||
        answer?.ar ||
        ""
      : answer || "";

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-colors sm:rounded-2xl dark:border-white/10 dark:bg-white/5"
    >
      {/* Question */}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full min-w-0 items-center justify-between gap-3 px-4 py-4 text-start transition-colors hover:bg-slate-100 sm:gap-4 sm:px-6 sm:py-5 dark:hover:bg-white/5"
      >
        <span className="min-w-0 break-words text-sm font-semibold leading-6 text-slate-900 sm:text-base sm:leading-7 dark:text-white">
          {localizedQuestion}
        </span>

        <ChevronDown
          size={20}
          className={`shrink-0 text-slate-500 transition-transform duration-300 dark:text-slate-400 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Answer */}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            className="overflow-hidden"
          >
            <p className="px-4 pb-4 text-sm leading-7 text-slate-600 sm:px-6 sm:pb-6 sm:text-base dark:text-slate-400">
              {localizedAnswer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}