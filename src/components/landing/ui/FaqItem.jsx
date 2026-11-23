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
    question?.[lang] ||
    question?.en ||
    question?.ar ||
    "";

  const localizedAnswer =
    answer?.[lang] ||
    answer?.en ||
    answer?.ar ||
    "";

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5">

      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <span className="font-semibold text-slate-900 dark:text-white">
          {localizedQuestion}
        </span>

        <ChevronDown
          size={20}
          className={`text-slate-500 dark:text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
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
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 leading-7 text-slate-600 dark:text-slate-400">
              {localizedAnswer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}