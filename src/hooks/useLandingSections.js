import { useContext } from "react";

import {
  LandingSectionsContext,
} from "../context/landing-sections-context";

export default function useLandingSections() {
  return useContext(LandingSectionsContext);
}