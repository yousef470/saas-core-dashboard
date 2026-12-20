import { getPricing } from "../../../services/pricingService";
import SectionTitle from "../ui/SectionTitle";
import PricingCard from "../ui/PricingCard";
import useTheme from "../../../hooks/useTheme";
import { useState } from "react";
import PlansModal from "../ui/PricingModal";

export default function Pricing() {
  const { t, lang } = useTheme();
  const isArabic = lang === "ar";

  const pricing = getPricing();
  const [showPlans, setShowPlans] = useState(false);

  const getGridColumns = (plans) => {
    if (plans.length === 1) {
      return "max-w-md mx-auto";
    }

    if (plans.length === 2) {
      return "sm:grid-cols-2";
    }

    return "sm:grid-cols-2 lg:grid-cols-3";
  };

  return (
    <section
      id="pricing"
      className="bg-white py-16 transition-colors sm:py-20 lg:py-32 dark:bg-[#060a13]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          badge={t.landing.pricing.badge}
          title={t.landing.pricing.title}
          subtitle={t.landing.pricing.subtitle}
        />

        {/* Demo Pricing Notice */}
        <div
          className="
            mx-auto
            mt-8
            max-w-3xl
            rounded-3xl
            border
            border-indigo-200
            bg-indigo-50
            p-5
            text-center
            dark:border-indigo-500/20
            dark:bg-indigo-500/10
            sm:mt-10
            sm:p-7
          "
        >
          <span
            className="
              inline-flex
              rounded-full
              bg-indigo-100
              px-3
              py-1
              text-xs
              font-semibold
              text-indigo-700
              dark:bg-indigo-500/20
              dark:text-indigo-300
            "
          >
            {isArabic ? "محتوى تجريبي" : "DEMO CONTENT"}
          </span>

          <h3
            className="
              mt-4
              text-lg
              font-bold
              text-slate-900
              dark:text-white
              sm:text-xl
            "
          >
            {isArabic
              ? "الأسعار المعروضة للتجربة فقط"
              : "These Prices Are for Demo Purposes Only"}
          </h3>

          <p
            className="
              mx-auto
              mt-3
              max-w-2xl
              text-sm
              leading-7
              text-slate-600
              dark:text-slate-300
              sm:text-base
            "
          >
            {isArabic
              ? "الخطط والأسعار الموجودة بالأسفل هي بيانات تجريبية لتوضيح إمكانية تخصيص قسم الأسعار داخل القالب، وليست سعر شراء SaaS Core Pro."
              : "The plans and prices below are sample content to demonstrate the customizable pricing section. They are not the purchase price of SaaS Core Pro."}
          </p>

          <a
            href="https://nexoradigital02.gumroad.com/l/saas-core-pro"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-5
              inline-flex
              w-full
              items-center
              justify-center
              rounded-xl
              bg-indigo-600
              px-6
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-indigo-500
              sm:w-auto
              sm:px-8
            "
          >
            {isArabic
              ? "احصل على القالب الكامل مقابل 49 دولارًا"
              : "Get the Complete Template – $49"}
          </a>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {isArabic ? "دفعة واحدة فقط" : "One-time payment"}
          </p>
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-20">
          {/* Three Plans or Less */}
          {pricing.length <= 3 ? (
            <div
              className={`grid grid-cols-1 gap-5 sm:gap-7 lg:gap-8 ${getGridColumns(
                pricing
              )}`}
            >
              {pricing.map((plan) => (
                <PricingCard key={plan.id} {...plan} />
              ))}
            </div>
          ) : (
            <>
              {/* Preview */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
                {pricing.slice(0, 3).map((plan) => (
                  <PricingCard key={plan.id} {...plan} />
                ))}
              </div>

              {/* View All */}
              <div className="mt-8 flex justify-center sm:mt-12">
                <button
                  type="button"
                  onClick={() => setShowPlans(true)}
                  className="
                    w-full
                    max-w-xs
                    rounded-xl
                    bg-indigo-600
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition
                    hover:bg-indigo-500
                    sm:w-auto
                    sm:max-w-none
                    sm:rounded-2xl
                    sm:px-8
                    sm:py-4
                    sm:text-base
                  "
                >
                  {t.landing.pricing.viewAllPlans}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <PlansModal
        open={showPlans}
        onClose={() => setShowPlans(false)}
        plans={pricing}
      />
    </section>
  );
}