import useCheckout from "../../hooks/useCheckout";
import useTheme from "../../hooks/useTheme";

import { Check, CreditCard, Wallet, Bitcoin, BadgeDollarSign } from "lucide-react";

export default function PaymentMethods() {
  const { paymentMethod, setPaymentMethod } = useCheckout();
  const { t, lang } = useTheme();

  const language = lang === "ar" ? "ar" : "en";

  const methods = [
    {
      id: "visa",
      title: {
        en: "Visa",
        ar: "فيزا",
      },
      subtitle: {
        en: "Credit / Debit Card",
        ar: "بطاقة ائتمانية / خصم",
      },
      icon: CreditCard,
      color: "text-blue-500 bg-blue-500/10 dark:bg-blue-500/20",
    },
    {
      id: "mastercard",
      title: {
        en: "Mastercard",
        ar: "ماستركارد",
      },
      subtitle: {
        en: "Credit / Debit Card",
        ar: "بطاقة ائتمانية / خصم",
      },
      icon: BadgeDollarSign,
      color: "text-orange-500 bg-orange-500/10 dark:bg-orange-500/20",
    },
    {
      id: "paypal",
      title: {
        en: "PayPal",
        ar: "باي بال",
      },
      subtitle: {
        en: "Fast Checkout",
        ar: "دفع سريع وآمن",
      },
      icon: Wallet,
      color: "text-sky-500 bg-sky-500/10 dark:bg-sky-500/20",
    },
    {
      id: "crypto",
      title: {
        en: "Crypto",
        ar: "العملات الرقمية",
      },
      subtitle: {
        en: "BTC • ETH • USDT",
        ar: "BTC • ETH • USDT",
      },
      icon: Bitcoin,
      color: "text-amber-500 bg-amber-500/10 dark:bg-amber-500/20",
    },
  ];

  return (
    <div className="space-y-6" dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t?.landing?.checkout?.paymentMethod || "طريقة الدفع"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {methods.map((method) => {
          const Icon = method.icon;
          const active = paymentMethod === method.id;

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setPaymentMethod(method.id)}
              className={`
                relative
                flex
                w-full
                items-center
                justify-between
                rounded-2xl
                border
                p-4
                ltr:text-left
                rtl:text-right
                outline-none
                transition-all
                duration-200
                active:scale-[0.99]
                ${
                  active
                    ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-950/20 dark:ring-indigo-500/20"
                    : "border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700 dark:hover:bg-slate-900/80"
                }
              `}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    transition-transform
                    duration-200
                    ${method.color}
                  `}
                >
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {method.title?.[language] || method.title?.en}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {method.subtitle?.[language] || method.subtitle?.en}
                  </p>
                </div>
              </div>

              <div
                className={`
                  flex
                  h-5
                  w-5
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  transition-all
                  duration-200
                  ${
                    active
                      ? "bg-indigo-600 text-white dark:bg-indigo-500"
                      : "border border-slate-300 dark:border-slate-600"
                  }
                `}
              >
                {active && <Check size={12} strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}