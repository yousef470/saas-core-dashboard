import { useMemo, useState } from "react";

import {
  getHero,
  updateHero,
  resetHero,
} from "../services/landing/heroService";

import { HeroContext } from "./hero-context";
import useTheme from "../hooks/useTheme";

export function HeroProvider({ children }) {
  const [hero, setHero] = useState(getHero());
  const { lang } = useTheme();

  const handleUpdateHero = (data) => {
    updateHero(data);
    setHero(getHero());
  };

  const handleResetHero = () => {
    resetHero();
    setHero(getHero());
  };

  const value = useMemo(
    () => ({
      hero,
      lang,
      updateHero: handleUpdateHero,
      resetHero: handleResetHero,
    }),
    [hero, lang]
  );

  return (
    <HeroContext.Provider value={value}>
      {children}
    </HeroContext.Provider>
  );
}