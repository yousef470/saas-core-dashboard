import { useMemo, useState } from "react";
import { getPricing } from "../services/pricingService";

import { CheckoutContext } from "../context/checkout-context";

import { validateCoupon } from "../services/checkout/couponService";
import useAuth from "../hooks/useAuth";

export function CheckoutProvider({ children }) {
  const { user } = useAuth();

  const [selectedPlanId, setSelectedPlanId] = useState(null);

  const [coupon, setCoupon] = useState(null);

  const [discount, setDiscount] = useState(0);

  const [paymentMethod, setPaymentMethod] = useState("visa");

  const [order, setOrder] = useState(null);

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    company: "",
    country: "",
    city: "",
    zip: "",
  });

  const [billing, setBilling] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    paypalEmail: "",
    walletAddress: "",
    cryptoCurrency: "Bitcoin",
  });

  const [errors, setErrors] = useState({});

  const plans = useMemo(() => getPricing(), []);

  const selectedPlan = useMemo(() => {
    if (!plans.length) {
      return null;
    }

    if (!selectedPlanId) {
      return plans[0];
    }

    return (
      plans.find((plan) => plan.id === selectedPlanId) ||
      plans[0]
    );
  }, [plans, selectedPlanId]);

  const subtotal = Number(selectedPlan?.price) || 0;

  const discountAmount =
    (subtotal * discount) / 100;

  const tax = 0;

  const total =
    subtotal - discountAmount + tax;

  const applyCoupon = (code) => {
    const result = validateCoupon(code);

    if (!result.valid) {
      setCoupon(null);
      setDiscount(0);

      return false;
    }

    setCoupon(code.trim().toUpperCase());
    setDiscount(result.discount);

    return true;
  };

  const clearCoupon = () => {
    setCoupon(null);
    setDiscount(0);
  };

const customerData = {
  ...customer,

  accountUserId: user?.id || "",

  fullName: user?.name || customer.fullName,

  email: user?.email || customer.email,
};

  return (
    <CheckoutContext.Provider
      value={{
        plans,

        selectedPlan,
        selectedPlanId,
        setSelectedPlanId,

        paymentMethod,
        setPaymentMethod,

        order,
        setOrder,

        customer: customerData,
        setCustomer,

        billing,
        setBilling,

        errors,
        setErrors,

        coupon,
        discount,

        subtotal,
        discountAmount,
        tax,
        total,

        applyCoupon,
        clearCoupon,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}