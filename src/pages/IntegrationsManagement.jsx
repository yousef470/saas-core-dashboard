import { useState } from "react";
import { createPortal } from "react-dom";

import useIntegrations from "../hooks/useIntegrations";
import useTheme from "../hooks/useTheme";

import IntegrationsSettings from "../components/landing-customizer/integrations/IntegrationsSettings";
import IntegrationsHeader from "../components/landing-customizer/integrations/IntegrationsHeader";
import IntegrationsList from "../components/landing-customizer/integrations/IntegrationsList";

import AddIntegrationModal from "../components/landing-customizer/integrations/modals/AddIntegrationModal";
import EditIntegrationModal from "../components/landing-customizer/integrations/modals/EditIntegrationModal";
import DeleteIntegrationModal from "../components/landing-customizer/integrations/modals/DeleteIntegrationModal";

const ICONS = [
  "Atom",
  "Zap",
  "Palette",
  "BarChart3",
  "Database",
  "CreditCard",
];

export default function IntegrationsManagement() {
  const { t } = useTheme();

  const {
    integrations,
    createIntegration,
    updateIntegration,
    deleteIntegration,
  } = useIntegrations();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingIntegration, setEditingIntegration] = useState(null);
  const [deletingIntegration, setDeletingIntegration] = useState(null);

  if (!integrations) {
    return null;
  }

  const handleAdd = () => {
    setIsAddOpen(true);
  };

  const handleCreate = (data) => {
    createIntegration({
      id: crypto.randomUUID(),
      ...data,
    });

    setIsAddOpen(false);
  };

  const handleEdit = (integration) => {
    setEditingIntegration(integration);
  };

  const handleUpdate = (id, data) => {
    updateIntegration(id, data);
    setEditingIntegration(null);
  };

  const handleDelete = (integration) => {
    setDeletingIntegration(integration);
  };

  const handleConfirmDelete = () => {
    if (!deletingIntegration) return;

    deleteIntegration(deletingIntegration.id);
    setDeletingIntegration(null);
  };

  return (
    <>
      <div className="min-w-0 space-y-6 sm:space-y-8">
        <IntegrationsSettings
          integrations={integrations}
          t={t}
        />

        <IntegrationsHeader
          t={t}
          onAdd={handleAdd}
        />

        <IntegrationsList
          items={integrations.items}
          t={t}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Render Modals Outside Dashboard Layout */}
      {createPortal(
        <>
          <AddIntegrationModal
            isOpen={isAddOpen}
            onClose={() => setIsAddOpen(false)}
            onSubmit={handleCreate}
            t={t}
            icons={ICONS}
          />

          <EditIntegrationModal
            key={editingIntegration?.id || "edit-integration"}
            integration={editingIntegration}
            onClose={() => setEditingIntegration(null)}
            onSubmit={handleUpdate}
            t={t}
            icons={ICONS}
          />

          <DeleteIntegrationModal
            integration={deletingIntegration}
            onClose={() => setDeletingIntegration(null)}
            onConfirm={handleConfirmDelete}
            t={t}
          />
        </>,
        document.body
      )}
    </>
  );
}