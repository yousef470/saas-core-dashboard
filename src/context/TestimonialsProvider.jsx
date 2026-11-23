import { useMemo, useState } from "react";

import {
  getTestimonials,
  updateTestimonial,
  createTestimonial,
  deleteTestimonial,
  resetTestimonials,
} from "../services/landing/testimonialsService";

import { TestimonialsContext } from "./testimonials-context";

export function TestimonialsProvider({ children }) {
  const [testimonials, setTestimonials] = useState(getTestimonials());

const handleUpdate = (id, data) => {
  const updated = updateTestimonial(id, data);

  console.log("Updated From Service");
  console.table(updated);

  setTestimonials(updated);
};

  const handleCreate = (item) => {
    setTestimonials(createTestimonial(item));
  };

  const handleDelete = (id) => {
    setTestimonials(deleteTestimonial(id));
  };

  const handleReset = () => {
    setTestimonials(resetTestimonials());
  };

  const value = useMemo(
    () => ({
      testimonials,
      updateTestimonial: handleUpdate,
      createTestimonial: handleCreate,
      deleteTestimonial: handleDelete,
      resetTestimonials: handleReset,
    }),
    [testimonials]
  );
console.table(testimonials);
  return (
    <TestimonialsContext.Provider value={value}>
      {children}
    </TestimonialsContext.Provider>
  );
}