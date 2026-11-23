import { useMemo, useState } from "react";

import {
  getLandingSections,
  updateLandingSection,
  resetLandingSections,
} from "../services/landing/landingSectionsService";

import { LandingSectionsContext } from "./landing-sections-context";

export function LandingSectionsProvider({ children }) {
  const [sections, setSections] = useState(
    getLandingSections()
  );

  const handleToggle = (id) => {
    setSections((current) =>
      updateLandingSection(id, !current[id])
    );
  };

  const handleReset = () => {
    setSections(resetLandingSections());
  };

  const value = useMemo(
    () => ({
      sections,
      toggleSection: handleToggle,
      resetSections: handleReset,
    }),
    [sections]
  );

  return (
    <LandingSectionsContext.Provider value={value}>
      {children}
    </LandingSectionsContext.Provider>
  );
}