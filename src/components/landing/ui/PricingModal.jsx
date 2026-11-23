import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import PricingCard from "./PricingCard";
import useTheme from "../../../hooks/useTheme";
import { createPortal } from "react-dom";

export default function PlansModal({
  open,
  onClose,
  plans,
}) {
  const { t } = useTheme();

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 50,
              scale: 0.96,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              fixed
              inset-0
              z-[110]
              flex
              items-center
              justify-center
              p-6
            "
          >
            {/* Modal Body Card */}
            <div
              className="
                w-full
                max-w-7xl
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-2xl
                dark:border-white/10
                dark:bg-[#12141c]
              "
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 px-8 py-6 dark:border-white/10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {t.landing.pricing.title}
                  </h2>

                  <p className="mt-2 text-slate-500 dark:text-slate-400">
                    {plans.length} {t.landing.pricing.availablePlans}
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="
                    rounded-xl
                    p-3
                    text-slate-500
                    transition
                    hover:bg-slate-100
                    hover:text-slate-900
                    dark:text-slate-400
                    dark:hover:bg-white/10
                    dark:hover:text-white
                  "
                >
                  <X size={22} />
                </button>
              </div>

              {/* Body */}
              <div
                className="
                  max-h-[75vh]
                  overflow-y-auto
                  p-8
                "
              >
                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                  {plans.map((plan) => (
                    <PricingCard
                      key={plan.id}
                      {...plan}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}