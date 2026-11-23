import { useContext } from "react";
import { CheckoutContext } from "../context/checkout-context";

export default function useCheckout() {
  return useContext(CheckoutContext);
}