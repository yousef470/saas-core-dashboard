import { useMemo, useState } from "react";

import {
  getFeatures,
  addFeature,
  updateFeature,
  deleteFeature,
  toggleFeature,
  getFeatureSectionSettings,
  saveFeatureSectionSettings,
} from "../services/features/featureService";

import { FeatureContext } from "./feature-context";

export function FeatureProvider({ children }) {
  const [features, setFeatures] = useState(getFeatures());

  const [sectionSettings, setSectionSettings] = useState(
    getFeatureSectionSettings()
  );

  const createFeature = (feature) => {
    addFeature(feature);

    setFeatures(getFeatures());
  };

  const handleUpdateFeature = (id, data) => {
    updateFeature(id, data);

    setFeatures(getFeatures());
  };

  const handleDeleteFeature = (id) => {
    deleteFeature(id);

    setFeatures(getFeatures());
  };

  const handleToggleFeature = (id) => {
    toggleFeature(id);

    setFeatures(getFeatures());
  };

  const handleUpdateSectionSettings = (settings) => {
    const updatedSettings = saveFeatureSectionSettings(settings);

    setSectionSettings(updatedSettings);
  };

  const value = useMemo(
    () => ({
      features,

      createFeature,

      updateFeature: handleUpdateFeature,

      deleteFeature: handleDeleteFeature,

      toggleFeature: handleToggleFeature,

      sectionSettings,

      updateSectionSettings: handleUpdateSectionSettings,
    }),
    [features, sectionSettings],
  );

  return (
    <FeatureContext.Provider value={value}>
      {children}
    </FeatureContext.Provider>
  );
}