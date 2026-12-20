import { useState } from "react";
import useTheme from "../hooks/useTheme";
import {
  getPricing,
  savePricing,
  resetPricing,
} from "../services/pricingService";

import PricingHeader from "../components/landing-customizer/pricing/PricingHeader";
import PricingStats from "../components/landing-customizer/pricing/PricingStats";
import PlanCard from "../components/landing-customizer/pricing/PlanCard";
import PlanModal from "../components/landing-customizer/pricing/PlanModal";

export default function PricingManager() {
  const { t } = useTheme();
  const [plans, setPlans] = useState(getPricing());
  const [modalPlan, setModalPlan] = useState(null);
  const [isNewPlan, setIsNewPlan] = useState(false);

  // Helper Utilities
  const normalizeLocalizedValue = (value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return {
        en: value.en || "",
        ar: value.ar || "",
      };
    }

    return {
      en: typeof value === "string" ? value : "",
      ar: "",
    };
  };

  const normalizeFeatures = (features) => {
    if (!Array.isArray(features)) return [];
    return features.map((feature) => normalizeLocalizedValue(feature));
  };

  // Handlers
  const handleOpenAddModal = () => {
    setIsNewPlan(true);
    setModalPlan({
      id: crypto.randomUUID(),
      name: { en: "", ar: "" },
      description: { en: "", ar: "" },
      price: 0,
      popular: false,
      premium: false,
      features: [{ en: "", ar: "" }],
    });
  };

  const handleOpenEditModal = (plan) => {
    setIsNewPlan(false);
    setModalPlan({
      ...plan,
      name: normalizeLocalizedValue(plan.name),
      description: normalizeLocalizedValue(plan.description),
      features: normalizeFeatures(plan.features),
    });
  };

  const handleCloseModal = () => setModalPlan(null);

  const handleSaveModalPlan = () => {
    if (!modalPlan) return;

    const cleanedPlan = {
      ...modalPlan,
      name: normalizeLocalizedValue(modalPlan.name),
      description: normalizeLocalizedValue(modalPlan.description),
      price:
        modalPlan.price === "" || modalPlan.price == null
          ? 0
          : Number(modalPlan.price) || 0,
      popular: Boolean(modalPlan.popular),
      premium: Boolean(modalPlan.premium),
      features: normalizeFeatures(modalPlan.features),
    };

    const updatedPlans = isNewPlan
      ? [...plans, cleanedPlan]
      : plans.map((p) => (p.id === cleanedPlan.id ? cleanedPlan : p));

    setPlans(updatedPlans);
    savePricing(updatedPlans);
    handleCloseModal();
  };

  const handleDeletePlan = (id) => {
    const updatedPlans = plans.filter((plan) => plan.id !== id);

    setPlans(updatedPlans);
    savePricing(updatedPlans);

    if (modalPlan?.id === id) handleCloseModal();
  };

  const handleRestore = () => {
    resetPricing();
    setPlans(getPricing());
  };

  // Modal Update Methods
  const updateModalField = (field, value) => {
    setModalPlan((prev) => ({ ...prev, [field]: value }));
  };

  const updateModalLocalizedField = (field, language, value) => {
    setModalPlan((prev) => {
      const current = normalizeLocalizedValue(prev[field]);

      return {
        ...prev,
        [field]: { ...current, [language]: value },
      };
    });
  };

  const updateModalFeature = (index, language, value) => {
    setModalPlan((prev) => {
      const features = normalizeFeatures(prev.features);
      const updated = [...features];
      const currentFeature = normalizeLocalizedValue(updated[index]);

      updated[index] = { ...currentFeature, [language]: value };

      return { ...prev, features: updated };
    });
  };

  const addModalFeature = () => {
    setModalPlan((prev) => ({
      ...prev,
      features: [...normalizeFeatures(prev.features), { en: "", ar: "" }],
    }));
  };

  const removeModalFeature = (index) => {
    setModalPlan((prev) => ({
      ...prev,
      features: normalizeFeatures(prev.features).filter((_, i) => i !== index),
    }));
  };

  const maxPrice =
    plans.length > 0
      ? Math.max(...plans.map((plan) => Number(plan.price) || 0))
      : 0;

  return (
    <>
      <div className="w-full min-w-0 space-y-5 overflow-x-hidden text-slate-900 dark:text-white sm:space-y-8">
        <PricingHeader
          t={t}
          onRestore={handleRestore}
          onOpenAddModal={handleOpenAddModal}
        />

        <div className="min-w-0">
          <PricingStats
            t={t}
            plansCount={plans.length}
            maxPrice={maxPrice}
          />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="min-w-0">
              <PlanCard
                plan={plan}
                t={t}
                normalizeLocalizedValue={normalizeLocalizedValue}
                normalizeFeatures={normalizeFeatures}
                onDelete={handleDeletePlan}
                onEdit={handleOpenEditModal}
              />
            </div>
          ))}
        </div>
      </div>

      <PlanModal
        modalPlan={modalPlan}
        isNewPlan={isNewPlan}
        t={t}
        onClose={handleCloseModal}
        onSave={handleSaveModalPlan}
        onUpdateField={updateModalField}
        onUpdateLocalizedField={updateModalLocalizedField}
        onUpdateFeature={updateModalFeature}
        onAddFeature={addModalFeature}
        onRemoveFeature={removeModalFeature}
      />
    </>
  );
}