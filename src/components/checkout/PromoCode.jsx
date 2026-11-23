import { useState } from "react";
import { Tag, CheckCircle2, Trash2 } from "lucide-react";
import useCheckout from "../../hooks/useCheckout";
import useTheme from "../../hooks/useTheme";

export default function PromoCode() {
  const { t, lang } = useTheme();
  const [code, setCode] = useState("");

  const { discount, applyCoupon, clearCoupon } = useCheckout();

  const handleApply = (couponCode) => {
    const targetCode = typeof couponCode === "string" ? couponCode : code;
    if (!targetCode.trim()) return;

    const success = applyCoupon(targetCode);

    if (success) {
      setCode("");
      return;
    }

    alert(t?.landing?.checkout?.invalidCoupon || "كوبون الخصم غير صالح");
  };

  const demoCoupons = ["SAVE10", "SAVE20", "WELCOME50"];

  return (
    <div className="space-y-4" dir={lang === "ar" ? "rtl" : "ltr"}>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
        {t?.landing?.checkout?.promoCode || "رمز الخصم"}
      </h3>

      <div className="flex gap-2.5">
        <div className="relative flex-1">
          <Tag
            size={18}
            className={`
              pointer-events-none
              absolute
              top-1/2
              -translate-y-1/2
              text-slate-400
              ${lang === "ar" ? "right-3.5" : "left-3.5"}
            `}
          />

          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t?.landing?.checkout?.enterCoupon || "أدخل الكوبون"}
            className={`
              w-full
              rounded-xl
              border
              border-slate-200
              bg-slate-50/50
              py-2.5
              text-sm
              font-medium
              text-slate-900
              outline-none
              transition-all
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:bg-white
              focus:ring-4
              focus:ring-indigo-500/20
              dark:border-slate-800
              dark:bg-slate-900/60
              dark:text-white
              dark:placeholder:text-slate-500
              ${lang === "ar" ? "pr-10 pl-3" : "pl-10 pr-3"}
            `}
          />
        </div>

        <button
          type="button"
          onClick={() => handleApply(code)}
          className="
            rounded-xl
            bg-slate-900
            px-4
            py-2.5
            text-sm
            font-semibold
            text-white
            transition-all
            duration-200
            hover:bg-slate-800
            active:scale-95
            dark:bg-indigo-600
            dark:hover:bg-indigo-500
          "
        >
          {t?.landing?.checkout?.apply || "تطبيق"}
        </button>
      </div>

      {/* Applied Coupon Status */}
      {discount > 0 ? (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-50/60 p-3 text-xs dark:bg-emerald-500/10">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium">
            <CheckCircle2 size={16} />
            <span>
              {t?.landing?.checkout?.couponApplied || "تم تطبيق الخصم"} ({discount}% OFF)
            </span>
          </div>

          <button
            type="button"
            onClick={clearCoupon}
            className="text-slate-400 transition-colors hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400"
            title="حذف الكوبون"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ) : null}

      {/* Demo Coupons List */}
      <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
        <p className="mb-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
          {t?.landing?.checkout?.demoCoupons || "كوبونات للتجربة:"}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {demoCoupons.map((coupon) => (
            <button
              key={coupon}
              type="button"
              onClick={() => {
                setCode(coupon);
                handleApply(coupon);
              }}
              className="
                rounded-lg
                border
                border-slate-200
                bg-slate-100/60
                px-2.5
                py-1
                text-[11px]
                font-mono
                font-medium
                text-slate-600
                transition-all
                hover:border-indigo-300
                hover:bg-indigo-50
                hover:text-indigo-600
                dark:border-slate-800
                dark:bg-slate-800/40
                dark:text-slate-400
                dark:hover:border-indigo-500/40
                dark:hover:bg-indigo-950/30
                dark:hover:text-indigo-400
              "
            >
              {coupon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}