import { useContext } from "react";

import { StatsContext } from "../context/stats-context";

export default function useStats() {
  return useContext(StatsContext);
}