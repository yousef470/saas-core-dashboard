import { useMemo, useState } from "react";

import {
  getStats,
  updateStat,
  createStat,
  deleteStat,
  resetStats,
} from "../services/landing/statsService";

import { StatsContext } from "./stats-context";

export function StatsProvider({ children }) {
  const [stats, setStats] = useState(getStats());

  const handleUpdateStat = (id, data) => {
    setStats(updateStat(id, data));
  };

  const handleCreateStat = (stat) => {
    setStats(createStat(stat));
  };

  const handleDeleteStat = (id) => {
    setStats(deleteStat(id));
  };

  const handleResetStats = () => {
    setStats(resetStats());
  };

  const value = useMemo(
    () => ({
      stats,
      updateStat: handleUpdateStat,
      createStat: handleCreateStat,
      deleteStat: handleDeleteStat,
      resetStats: handleResetStats,
    }),
    [stats]
  );

  return (
    <StatsContext.Provider value={value}>
      {children}
    </StatsContext.Provider>
  );
}