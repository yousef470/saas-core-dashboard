
import { useState } from "react";
import { ShoppingBag, Loader2 } from "lucide-react";
import useCheckout from "../../hooks/useCheckout";
import { useNavigate } from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import { processPayment } from "../../services/checkout/paymentService";
import {
  validateCustomer,
  validateBilling,
} from "../../services/checkout/validationService";
import ProcessingModal from "./ProcessingModal";

export default function OrderSummary() {
  const { t, lang } = useTheme();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showProcessing, setShowProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const {
    selectedPlan,
    subtotal,
    discountAmount = 0,
    total = 0,
    paymentMethod,
    customer,
    billing,
    setOrder,
    setErrors,
  } = useCheckout();

  const handleCheckout = async () => {
    setCheckoutError("");

    const customerValidation = validateCustomer(customer);

    const billingValidation = validateBilling(
      paymentMethod,
      billing,
    );

    const validationErrors = {
      ...customerValidation.errors,
      ...billingValidation.errors,
    };

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setErrors({});

    setLoading(true);
    setShowProcessing(true);

    try {
      const result = await processPayment({
        plan: selectedPlan,
        total,
        subtotal,
        discount: discountAmount,
        paymentMethod,
        customer,
      });

      /*
       * -------------------------------------------------------
       * CHECKOUT RESTRICTIONS
       * -------------------------------------------------------
       */

      if (result?.code === "CHECKOUT_NOT_ALLOWED") {
        setShowProcessing(false);
        setLoading(false);

        setCheckoutError(
          lang === "ar"
            ? "هذا الحساب غير مسموح له بإتمام عمليات الشراء."
            : "This account is not allowed to make purchases.",
        );

        return;
      }

      if (result?.code === "DUPLICATE_PLAN") {
        setShowProcessing(false);
        setLoading(false);

        setCheckoutError(
          lang === "ar"
            ? "لقد قمت بشراء هذه الخطة بالفعل. اختر خطة أخرى للمتابعة."
            : "You already purchased this plan. Please choose another plan.",
        );

        return;
      }

      if (result?.success) {
        setOrder(result);

        setTimeout(() => {
          setShowProcessing(false);
          navigate("/checkout/success");
        }, 4500);

        return;
      }

      /*
       * Real payment failure.
       */
      setTimeout(() => {
        setShowProcessing(false);
        navigate("/checkout/cancel");
      }, 4500);
    } catch (error) {
      console.error("Payment Error:", error);

      setShowProcessing(false);

      navigate("/checkout/cancel");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedPlan) {
    return null;
  }

  const getLocalizedValue = (value) => {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      return (
        value?.[lang] ||
        value?.en ||
        value?.ar ||
        ""
      );
    }

    return typeof value === "string" ? value : "";
  };

  const planName = getLocalizedValue(selectedPlan.name);

  return (
    <div>
      <div className="space-y-6">
        {/* Title */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
            <ShoppingBag size={20} />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t?.landing?.checkout?.orderSummary ||
              "ملخص الطلب"}
          </h2>
        </div>

        {/* Itemized Calculations */}
        <div className="space-y-3.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">
              {t?.landing?.checkout?.plan ||
                "الباقة المختارة"}
            </span>

            <span className="font-semibold text-slate-900 dark:text-white">
              {planName}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">
              {t?.landing?.checkout?.price ||
                "السعر الأساسي"}
            </span>

            <span className="font-medium text-slate-900 dark:text-white">
              ${Number(subtotal || 0).toFixed(2)}
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">
                {t?.landing?.checkout?.discount ||
                  "الخصم"}
              </span>

              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                -$
                {Number(discountAmount).toFixed(2)}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">
              {t?.landing?.checkout?.tax || "الضريبة"}
            </span>

            <span className="font-medium text-slate-900 dark:text-white">
              $0.00
            </span>
          </div>

          {/* Total Price */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-base font-bold dark:border-slate-800">
            <span className="text-slate-900 dark:text-white">
              {t?.landing?.checkout?.total ||
                "الإجمالي النهائي"}
            </span>

            <span className="text-xl text-indigo-600 dark:text-indigo-400">
              ${Number(total || 0).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Error */}
        {checkoutError && (
          <div
            className="
              rounded-xl
              border
              border-red-200
              bg-red-50
              px-4
              py-3
              text-sm
              font-medium
              text-red-600
              dark:border-red-500/20
              dark:bg-red-500/10
              dark:text-red-400
            "
          >
            {checkoutError}
          </div>
        )}

        {/* Primary Action Button */}
        <button
          type="button"
          onClick={handleCheckout}
          disabled={loading}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-indigo-600
            py-3.5
            px-4
            font-semibold
            text-white
            shadow-lg
            shadow-indigo-600/20
            transition-all
            duration-200
            hover:bg-indigo-500
            active:scale-[0.99]
            disabled:cursor-not-allowed
            disabled:opacity-70
            dark:bg-indigo-500
            dark:hover:bg-indigo-600
          "
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />

              <span>
                {t?.landing?.checkout?.processing ||
                  "جاري المعالجة..."}
              </span>
            </>
          ) : (
            <span>
              {t?.landing?.checkout?.completePurchase ||
                "إتمام الشراء"}
            </span>
          )}
        </button>
      </div>

      {showProcessing && <ProcessingModal />}
    </div>
  );
}

