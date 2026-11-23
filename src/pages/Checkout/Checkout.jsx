import { useEffect } from "react";
import { useParams } from "react-router-dom";

import CheckoutLayout from "../../components/checkout/CheckoutLayout";
import useCheckout from "../../hooks/useCheckout";

export default function Checkout() {
  const { planId } = useParams();

  const { setSelectedPlanId } = useCheckout();

  useEffect(() => {
    if (planId) {
      setSelectedPlanId(planId);
    }
  }, [planId, setSelectedPlanId]);

  return <CheckoutLayout />;
}