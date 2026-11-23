import { useContext } from "react";

import { ShowcaseContext } from "../context/showcase-context";

export default function useShowcase() {
  return useContext(ShowcaseContext);
}