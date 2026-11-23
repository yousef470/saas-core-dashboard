import { useMemo, useState } from "react";

import {
  getCTA,
  updateCTA,
  resetCTA,
} from "../services/landing/ctaService";

import { CTAContext } from "./CTAContext";

export function CTAProvider({ children }) {
  const [cta, setCTA] = useState(getCTA());

  const handleUpdate = (data) => {
    setCTA(updateCTA(data));
  };

  const handleReset = () => {
    setCTA(resetCTA());
  };

  const value = useMemo(
    () => ({
      cta,
      updateCTA: handleUpdate,
      resetCTA: handleReset,
    }),
    [cta]
  );

  return (
    <CTAContext.Provider value={value}>
      {children}
    </CTAContext.Provider>
  );
}