import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { paymentSteps } from "../../services/checkout/paymentSteps";
import useTheme from "../../hooks/useTheme";

export default function ProcessingModal() {
  const { t, lang } = useTheme();

  const [currentStep, setCurrentStep] = useState(0);

  // منع السكرول في الصفحة الخلفية أول ما المودال يفتح
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    if (currentStep >= paymentSteps.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, paymentSteps[currentStep].duration);

    return () => clearTimeout(timer);
  }, [currentStep]);

  const getLocalizedValue = (value) => {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      return (
        value?.[lang] ||
        value?.en ||
        value?.ar ||
        ""
      );
    }

    return typeof value === "string" ? value : "";
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="
          fixed
          inset-0
          z-[9999]
          flex
          items-center
          justify-center
          bg-black/60
          dark:bg-black/80
          backdrop-blur-md
          p-4
          overflow-y-auto
        "
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          exit={{
            scale: 0.9,
            opacity: 0,
          }}
          className="
            w-full
            max-w-lg
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-2xl
            dark:border-white/10
            dark:bg-[#111827]
          "
        >
          <h2
            className="
              mb-2
              text-center
              text-2xl
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            {t.landing.checkout.processing}
          </h2>

          <p
            className="
              mb-8
              text-center
              text-slate-500
              dark:text-slate-400
            "
          >
            {t.landing.checkout.pleaseWait}
          </p>

          <div className="space-y-4">
            {paymentSteps.map((step, index) => {
              const stepTitle = getLocalizedValue(step.title);

              return (
                <div
                  key={step.id}
                  className="flex items-center justify-between"
                >
                  <span
                    className={`
                      transition
                      ${
                        index <= currentStep
                          ? "text-slate-900 dark:text-white font-medium"
                          : "text-slate-400 dark:text-slate-500"
                      }
                    `}
                  >
                    {stepTitle}
                  </span>

                  {index < currentStep ? (
                    <CheckCircle2
                      size={20}
                      className="text-emerald-500 dark:text-emerald-400"
                    />
                  ) : index === currentStep ? (
                    <Loader2
                      size={20}
                      className="animate-spin text-indigo-600 dark:text-indigo-400"
                    />
                  ) : (
                    <div
                      className="
                        h-5
                        w-5
                        rounded-full
                        border
                        border-slate-300
                        dark:border-slate-600
                      "
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div
            className="
              mt-8
              h-2
              overflow-hidden
              rounded-full
              bg-slate-200
              dark:bg-[#1e293b]
            "
          >
            <motion.div
              animate={{
                width: `${
                  ((currentStep + 1) /
                    paymentSteps.length) *
                  100
                }%`,
              }}
              transition={{ duration: 0.4 }}
              className="h-full bg-indigo-500"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}