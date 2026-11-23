import { useContext } from "react";
import { FAQContext } from "../context/FAQ-context";

export default function useFAQ() {
  return useContext(FAQContext);
}