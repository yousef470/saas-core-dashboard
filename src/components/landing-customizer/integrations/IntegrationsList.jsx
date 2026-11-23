
import IntegrationCard from "./IntegrationCard";

export default function IntegrationsList({
  items,
  t,
  onEdit,
  onDelete,
}) {
  if (!items?.length) {
    return (
      <div
        className="
          rounded-3xl
          border
          border-dashed
          border-slate-300
          bg-white
          px-6
          py-12
          text-center
          dark:border-white/10
          dark:bg-[#111827]
        "
      >
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t.integrationsPage.noIntegrations ||
            "No integrations available."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {items.map((item) => (
        <IntegrationCard
          key={item.id}
          item={item}
          t={t}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

