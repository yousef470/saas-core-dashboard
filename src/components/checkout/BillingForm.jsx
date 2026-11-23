import useCheckout from "../../hooks/useCheckout";
import useTheme from "../../hooks/useTheme";
import { Wallet, Bitcoin, CreditCard, Calendar, Lock, User } from "lucide-react";

export default function BillingForm() {
  const { t } = useTheme();
  const {
    paymentMethod,
    billing,
    setBilling,
    errors,
  } = useCheckout();

  const handleChange = (e) => {
    setBilling((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // دالة مخصصة لتنسيق رقم الكارت (إضافة مسافة كل 4 أرقام)
  const handleCardNumberChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const truncatedValue = rawValue.slice(0, 16);
    const formattedValue = truncatedValue.replace(/(\d{4})(?=\d)/g, "$1 ");

    setBilling((prev) => ({
      ...prev,
      cardNumber: formattedValue,
    }));
  };

  // دالة مخصصة لتنسيق تاريخ الانتهاء (إضافة / تلقائياً بعد الشارع/الشهر)
  const handleExpiryChange = (e) => {
    let rawValue = e.target.value.replace(/\D/g, ""); // إزالة الأرقام فقط
    rawValue = rawValue.slice(0, 4); // بحد أقصى 4 أرقام (MMYY)

    let formattedValue = rawValue;
    if (rawValue.length > 2) {
      formattedValue = `${rawValue.slice(0, 2)}/${rawValue.slice(2)}`;
    }

    setBilling((prev) => ({
      ...prev,
      expiry: formattedValue,
    }));
  };

  const getInputStyle = (errorKey, focusRingColor = "focus:ring-indigo-500/20 focus:border-indigo-500") => `
    w-full
    rounded-xl
    border
    ${errors?.[errorKey] ? "border-red-500 bg-red-50/10" : "border-slate-200 dark:border-slate-800"}
    bg-slate-50/50
    px-4
    py-3.5
    text-sm
    font-medium
    text-slate-900
    placeholder:text-slate-400
    outline-none
    transition-all
    duration-200
    focus:bg-white
    focus:ring-4
    ${focusRingColor}
    dark:bg-slate-900/60
    dark:text-white
    dark:placeholder:text-slate-500
    dark:focus:bg-slate-900
  `;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.landing.checkout.billingInformation}
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {paymentMethod?.toUpperCase()}
        </span>
      </div>

      {/* Credit Card Section */}
      {(paymentMethod === "visa" || paymentMethod === "mastercard") && (
        <div className="space-y-4">
          {/* Card Holder */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {t.landing.checkout.cardHolder}
            </label>
            <div className="relative">
              <input
                type="text"
                name="cardHolder"
                value={billing.cardHolder}
                onChange={handleChange}
                autoComplete="cc-name"
                className={getInputStyle("cardHolder")}
                placeholder={t.landing.checkout.cardHolderPlaceholder}
              />
              <User className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 rtl:left-3.5 rtl:right-auto" />
            </div>
            {errors?.cardHolder && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.cardHolder}
              </p>
            )}
          </div>

          {/* Card Number */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {t.landing.checkout.cardNumber}
            </label>
            <div className="relative">
              <input
                type="text"
                name="cardNumber"
                maxLength={19}
                value={billing.cardNumber}
                onChange={handleCardNumberChange}
                autoComplete="cc-number"
                className={getInputStyle("cardNumber")}
                placeholder="4242 4242 4242 4242"
              />
              <CreditCard className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 rtl:left-3.5 rtl:right-auto" />
            </div>
            {errors?.cardNumber && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.cardNumber}
              </p>
            )}
          </div>

          {/* Expiry & CVV Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {t.landing.checkout.expiry}
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="expiry"
                  maxLength={5} // 2 أرقام شهر + / + 2 أرقام سنة
                  value={billing.expiry}
                  onChange={handleExpiryChange}
                  autoComplete="cc-exp"
                  className={getInputStyle("expiry")}
                  placeholder="MM/YY"
                />
                <Calendar className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 rtl:left-3.5 rtl:right-auto" />
              </div>
              {errors?.expiry && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.expiry}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {t.landing.checkout.cvv}
              </label>
              <div className="relative">
                <input
                  type="password"
                  name="cvv"
                  maxLength={4}
                  value={billing.cvv}
                  onChange={handleChange}
                  autoComplete="cc-csc"
                  className={getInputStyle("cvv")}
                  placeholder="123"
                />
                <Lock className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 rtl:left-3.5 rtl:right-auto" />
              </div>
              {errors?.cvv && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.cvv}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PayPal Section */}
      {paymentMethod === "paypal" && (
        <div className="space-y-4 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 dark:border-sky-500/10">
          <div className="flex items-center gap-2.5 text-sky-600 dark:text-sky-400">
            <Wallet className="h-5 w-5" />
            <span className="text-sm font-semibold">{t.landing.checkout.paypalAccount}</span>
          </div>

          <div>
            <input
              type="email"
              name="paypalEmail"
              value={billing.paypalEmail}
              onChange={handleChange}
              autoComplete="email"
              className={getInputStyle("paypalEmail", "focus:ring-sky-500/20 focus:border-sky-500")}
              placeholder={t.landing.checkout.paypalPlaceholder}
            />
            {errors?.paypalEmail && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.paypalEmail}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Crypto Section */}
      {paymentMethod === "crypto" && (
        <div className="space-y-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 dark:border-amber-500/10">
          <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
            <Bitcoin className="h-5 w-5" />
            <span className="text-sm font-semibold">{t.landing.checkout.cryptoWallet}</span>
          </div>

          <div className="space-y-3">
            <div>
              <input
                type="text"
                name="walletAddress"
                value={billing.walletAddress}
                onChange={handleChange}
                className={getInputStyle("walletAddress", "focus:ring-amber-500/20 focus:border-amber-500")}
                placeholder={t.landing.checkout.walletAddress}
              />
              {errors?.walletAddress && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.walletAddress}
                </p>
              )}
            </div>

            <select
              name="cryptoCurrency"
              value={billing.cryptoCurrency}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/20 dark:border-slate-800 dark:bg-slate-900/60 dark:text-white dark:focus:bg-slate-900"
            >
              <option value="Bitcoin">{t.landing.checkout.bitcoin}</option>
              <option value="Ethereum">{t.landing.checkout.ethereum}</option>
              <option value="USDT">{t.landing.checkout.usdt}</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}