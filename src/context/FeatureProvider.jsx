import { useMemo, useState } from "react";

import {
  getFeatures,
  addFeature,
  updateFeature,
  deleteFeature,
  toggleFeature,
} from "../services/features/featureService";

import { FeatureContext } from "./feature-context";

export function FeatureProvider({ children }) {
  const [features, setFeatures] = useState(getFeatures());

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

  const value = useMemo(
    () => ({
      features,

      createFeature,

      updateFeature: handleUpdateFeature,

      deleteFeature: handleDeleteFeature,

      toggleFeature: handleToggleFeature,
    }),
    [features],
  );

  return (
    <FeatureContext.Provider value={value}>{children}</FeatureContext.Provider>
  );
}
