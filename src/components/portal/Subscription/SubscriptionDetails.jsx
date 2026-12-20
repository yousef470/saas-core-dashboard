import {
  CalendarDays,
  ShoppingBag,
  Receipt,
} from "lucide-react";

import DetailCard from "./DetailCard";

const mutedTextClasses = "text-slate-500 dark:text-slate-400";

export default function SubscriptionDetails({
  isArabic,
  purchaseDate,
  orderId,
  paymentMethod,
  formatDate,
}) {
  const formattedPaymentMethod = paymentMethod
    ? String(paymentMethod).charAt(0).toUpperCase() +
      String(paymentMethod).slice(1)
    : "-";

  return (
    <section className="min-w-0">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          {isArabic ? "تفاصيل الاشتراك" : "Subscription Details"}
        </h2>

        <p className={`mt-1 text-sm ${mutedTextClasses}`}>
          {isArabic
            ? "معلومات عملية الشراء والدفعة الحالية."
            : "Information about your purchase and current payment."}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <DetailCard
          icon={<CalendarDays size={19} />}
          label={isArabic ? "تاريخ الشراء" : "Purchase Date"}
          value={formatDate(purchaseDate)}
        />

        <DetailCard
          icon={<ShoppingBag size={19} />}
          label={isArabic ? "رقم الطلب" : "Order ID"}
          value={orderId}
        />

        <DetailCard
          icon={<Receipt size={19} />}
          label={isArabic ? "طريقة الدفع" : "Payment Method"}
          value={formattedPaymentMethod}
        />
      </div>
    </section>
  );
}