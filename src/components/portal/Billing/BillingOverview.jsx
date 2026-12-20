import {
  CreditCard,
  Receipt,
  DollarSign,
} from "lucide-react";

import { BillingStat } from "./BillingUI";

export default function BillingOverview({
  isArabic,
  totalPaid,
  paidPayments,
  latestPayment,
}) {
  return (
    <section className="min-w-0">
      <div className="mb-4">
        <h2
          className="text-base font-semibold sm:text-lg"
          style={{
            color: "var(--text-main)",
          }}
        >
          {isArabic ? "نظرة عامة" : "Billing Overview"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <BillingStat
          title={isArabic ? "إجمالي المدفوعات" : "Total Paid"}
          value={`$${totalPaid.toFixed(2)}`}
          icon={<DollarSign size={19} />}
        />

        <BillingStat
          title={isArabic ? "عمليات الدفع" : "Payments"}
          value={paidPayments.length}
          icon={<Receipt size={19} />}
        />

        <BillingStat
          title={isArabic ? "آخر دفعة" : "Last Payment"}
          value={
            latestPayment
              ? `$${Number(latestPayment.total || 0).toFixed(2)}`
              : "$0.00"
          }
          icon={<CreditCard size={19} />}
        />
      </div>
    </section>
  );
}