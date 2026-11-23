import { useContext } from "react";
import { FeatureContext } from "../context/feature-context";

export default function useFeatures() {
  return useContext(FeatureContext);
}