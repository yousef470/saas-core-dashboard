export default function CRMHeader({ t }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
          {t.crmPage.title}
        </h1>

        <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">
          {t.crmPage.subtitle}
        </p>
      </div>
    </div>
  );
}