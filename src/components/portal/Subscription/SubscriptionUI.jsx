import SubscriptionHeader from "./SubscriptionHeader";
import CurrentPlanCard from "./CurrentPlanCard";
import SubscriptionDetails from "./SubscriptionDetails";
import SubscriptionActions from "./SubscriptionActions";
import EmptySubscription from "./EmptySubscription";

export default function SubscriptionUI({
  isArabic,
  hasSubscription,
  planName,
  planPrice,
  hasRealSubscription,
  purchaseDate,
  orderId,
  paymentMethod,
  formatDate,
}) {
  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:px-6 lg:px-8"
    >
      <div className="min-w-0 space-y-6 sm:space-y-8">
        <SubscriptionHeader isArabic={isArabic} />

        {!hasSubscription ? (
          <EmptySubscription isArabic={isArabic} />
        ) : (
          <>
            <CurrentPlanCard
              isArabic={isArabic}
              planName={planName}
              planPrice={planPrice}
              hasRealSubscription={hasRealSubscription}
            />

            <SubscriptionDetails
              isArabic={isArabic}
              purchaseDate={purchaseDate}
              orderId={orderId}
              paymentMethod={paymentMethod}
              formatDate={formatDate}
            />

            <SubscriptionActions isArabic={isArabic} />
          </>
        )}
      </div>
    </div>
  );
}