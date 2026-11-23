
import { useMemo, useState } from "react";

import {
  getIntegrations,
  updateIntegrations,
  createIntegration,
  updateIntegration,
  deleteIntegration,
  resetIntegrations,
} from "../services/landing/integrationsService";

import { IntegrationsContext } from "./integrations-context";

export function IntegrationsProvider({ children }) {
  const [integrations, setIntegrations] = useState(
    getIntegrations()
  );

  const handleUpdate = (data) => {
    setIntegrations(
      updateIntegrations(data)
    );
  };

  const handleCreate = (item) => {
    setIntegrations(
      createIntegration(item)
    );
  };

  const handleUpdateItem = (id, data) => {
    setIntegrations(
      updateIntegration(id, data)
    );
  };

  const handleDelete = (id) => {
    setIntegrations(
      deleteIntegration(id)
    );
  };

  const handleReset = () => {
    setIntegrations(
      resetIntegrations()
    );
  };

  const value = useMemo(
    () => ({
      integrations,

      updateIntegrations: handleUpdate,

      createIntegration: handleCreate,

      updateIntegration: handleUpdateItem,

      deleteIntegration: handleDelete,

      resetIntegrations: handleReset,
    }),
    [integrations]
  );

  return (
    <IntegrationsContext.Provider value={value}>
      {children}
    </IntegrationsContext.Provider>
  );
}

