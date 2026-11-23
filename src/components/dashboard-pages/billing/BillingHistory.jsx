
import { motion } from "framer-motion";
import { FileText, ArrowUpRight, ArrowDownLeft, Inbox } from "lucide-react";

function BillingHistory({
  t,
  lang,
  dynamicInvoices = [],
  getStatusStyle,
  itemVariants,
}) {
  const invoicesList = dynamicInvoices.slice(0, 12);

  return (
    <motion.div
      variants={itemVariants}
      className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-sm transition-all duration-300"
    >
      {/* Header */}
      <div className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {t.billingPage.unifiedAuditLog}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {dynamicInvoices.length} {t.billingPage.totalTransactions || "Transactions"}
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {invoicesList.length === 0 ? (
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-3">
            <Inbox className="w-8 h-8" />
          </div>
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            No transactions found
          </p>
        </div>
      ) : (
        <>
          {/* 1. Desktop View Table */}
          <div className="hidden md:block overflow-x-auto">
            <table
              className={`w-full text-sm ${
                lang === "ar" ? "text-right" : "text-left"
              }`}
            >
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800/80 text-slate-400 dark:text-slate-500 font-semibold text-xs bg-slate-50/50 dark:bg-slate-800/20">
                  <th className="py-3.5 px-6">{t.billingPage.date}</th>
                  <th className="py-3.5 px-4">{t.billingPage.referenceId}</th>
                  <th className="py-3.5 px-4">{t.billingPage.entityCustomer}</th>
                  <th className="py-3.5 px-4">{t.billingPage.classification}</th>
                  <th className="py-3.5 px-4">{t.billingPage.amount}</th>
                  <th className="py-3.5 px-6 text-center">
                    {t.billingPage.status}
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-700 dark:text-slate-300">
                {invoicesList.map((invoice, index) => {
                  const isExpense = invoice.txType === "Expense";
                  const amountVal = (invoice.amount || 0).toLocaleString();

                  return (
                    <tr
                      key={invoice.id || index}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors duration-150"
                    >
                      {/* Date */}
                      <td className="py-4 px-6 text-slate-500 dark:text-slate-400 text-xs whitespace-nowrap font-normal">
                        {invoice.date}
                      </td>

                      {/* Reference ID */}
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-mono text-xs tracking-tight">
                        {invoice.id}
                      </td>

                      {/* Customer / Entity */}
                      <td className="py-4 px-4 text-slate-900 dark:text-white font-semibold">
                        {invoice.customer}
                      </td>

                      {/* Type Badge */}
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                            isExpense
                              ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                              : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                          }`}
                        >
                          {isExpense ? (
                            <ArrowUpRight className="w-3 h-3" />
                          ) : (
                            <ArrowDownLeft className="w-3 h-3" />
                          )}
                          {isExpense ? t.billingPage.expense : t.billingPage.income}
                        </span>
                      </td>

                      {/* Amount */}
                      <td
                        className={`py-4 px-4 font-black text-sm sm:text-base ${
                          isExpense
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {isExpense ? "-" : "+"}${amountVal}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold inline-block min-w-[75px] ${getStatusStyle(
                            invoice.status
                          )}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 2. Mobile View Cards */}
          <div className="block md:hidden p-4 space-y-3">
            {invoicesList.map((invoice, index) => {
              const isExpense = invoice.txType === "Expense";
              const amountVal = (invoice.amount || 0).toLocaleString();

              return (
                <div
                  key={invoice.id || index}
                  className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col gap-3 relative overflow-hidden transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700"
                >
                  {/* Left Highlight Indicator Line */}
                  <div
                    className={`absolute top-0 bottom-0 left-0 w-1 ${
                      isExpense ? "bg-rose-500" : "bg-indigo-500"
                    }`}
                  />

                  {/* Customer & Type */}
                  <div className="flex justify-between items-start pl-1">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {invoice.customer}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                        {invoice.id}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        isExpense
                          ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                      }`}
                    >
                      {isExpense ? t.billingPage.expense : t.billingPage.income}
                    </span>
                  </div>

                  <div className="h-[1px] w-full bg-slate-200/60 dark:bg-slate-800/80" />

                  {/* Details Footer */}
                  <div className="flex justify-between items-end pl-1">
                    <div className="flex flex-col">
                      <span className="text-[11px] text-slate-400 font-normal">
                        {invoice.date}
                      </span>
                      <span
                        className={`text-base font-black mt-0.5 ${
                          isExpense
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {isExpense ? "-" : "+"}${amountVal}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold min-w-[75px] text-center ${getStatusStyle(
                        invoice.status
                      )}`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </motion.div>
  );
}

export default BillingHistory;