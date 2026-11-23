import { getPricing } from "../../../services/pricingService";
import SectionTitle from "../ui/SectionTitle";
import PricingCard from "../ui/PricingCard";
import useTheme from "../../../hooks/useTheme";
import { useState } from "react";
import PlansModal from "../ui/PricingModal";
export default function Pricing() {
  const { t } = useTheme();
  const pricing = getPricing();
const [showPlans, setShowPlans] = useState(false);
  return (
    <section
  id="pricing"
  className="bg-white py-32 dark:bg-[#060a13]"
>

      <div className="max-w-7xl mx-auto px-6">

<SectionTitle
  badge={t.landing.pricing.badge}
  title={t.landing.pricing.title}
  subtitle={t.landing.pricing.subtitle}
/>

<div className="mt-20">

  {/* لو عدد الخطط قليل */}
  {pricing.length <= 3 ? (
    <div
      className={`
        grid gap-8
        ${
          pricing.length === 1
            ? "max-w-md mx-auto"
            : pricing.length === 2
            ? "lg:grid-cols-2"
            : "lg:grid-cols-3"
        }
      `}
    >
      {pricing.map((plan) => (
        <PricingCard
          key={plan.id}
          {...plan}
        />
      ))}
    </div>
  ) : (
    <>
      {/* Preview */}
      <div className="grid lg:grid-cols-3 gap-8">
        {pricing.slice(0, 3).map((plan) => (
          <PricingCard
            key={plan.id}
            {...plan}
          />
        ))}
      </div>

      {/* View All */}
      <div className="flex justify-center mt-12">
        <button
          onClick={() => setShowPlans(true)}
          className="
            px-8 py-4
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-500
            transition
            font-semibold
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