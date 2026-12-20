import IntegrationCard from "./IntegrationCard";

export default function IntegrationsList({
  items,
  t,
  onEdit,
  onDelete,
}) {
  if (!items?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center sm:rounded-3xl sm:px-6 sm:py-12 dark:border-white/10 dark:bg-[#111827]">
        <p className="break-words text-sm text-slate-500 dark:text-slate-400">
          {t.integrationsPage.noIntegrations ||
            "No integrations available."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 gap-4 sm:gap-6">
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