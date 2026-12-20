import {
  ShoppingBag,
  CreditCard,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

import { QuickAction } from "./DashboardUI";

export default function QuickActionsSection({ isArabic }) {
  return (
    <section className="min-w-0">
      <div className="mb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {isArabic ? "اختصارات" : "Shortcuts"}
        </p>

        <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
          {isArabic ? "إجراءات سريعة" : "Quick Actions"}
        </h2>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <QuickAction
          to="/portal/orders"
          icon={<ShoppingBag size={19} />}
          title={isArabic ? "طلباتي" : "My Orders"}
        />

        <QuickAction
          to="/portal/subscription"
          icon={<CreditCard size={19} />}
          title={isArabic ? "الاشتراك" : "Subscription"}
        />

        <QuickAction
          to="/portal/services"
          icon={<Briefcase size={19} />}
          title={isArabic ? "خدماتي ومشاريعي" : "My Services"}
        />

        <QuickAction
          to="/portal/account"
          icon={<ArrowUpRight size={19} />}
          title={isArabic ? "حسابي" : "My Account"}
        />
      </div>
    </section>
  );
}