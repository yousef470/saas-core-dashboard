import { useContext } from "react";
import { CTAContext } from "../context/CTAContext";

export default function useCTA() {
  return useContext(CTAContext);
}