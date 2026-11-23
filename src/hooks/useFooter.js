import { useContext } from "react";

import { FooterContext } from "../context/footer-context";

export default function useFooter() {
  return useContext(FooterContext);
}