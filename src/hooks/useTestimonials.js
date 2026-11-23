import { useContext } from "react";
import { TestimonialsContext } from "../context/testimonials-context";

export default function useTestimonials() {
  return useContext(TestimonialsContext);
}