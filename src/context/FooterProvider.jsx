import { useMemo, useState } from "react";

import {
  getFooter,
  updateFooter,
  resetFooter,
} from "../services/landing/footerService";

import { FooterContext } from "./footer-context";

export function FooterProvider({ children }) {
  const [footer, setFooter] = useState(getFooter());

  const handleUpdate = (data) => {
    setFooter(updateFooter(data));
  };

  const handleReset = () => {
    setFooter(resetFooter());
  };

  const value = useMemo(
    () => ({
      footer,
      updateFooter: handleUpdate,
      resetFooter: handleReset,
    }),
    [footer]
  );

  return (
    <FooterContext.Provider value={value}>
      {children}
    </FooterContext.Provider>
  );
}