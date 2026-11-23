import { useContext } from "react";

import { HeroContext } from "../context/hero-context";

export default function useHero() {
  return useContext(HeroContext);
}