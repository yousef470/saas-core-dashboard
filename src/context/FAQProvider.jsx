import { useMemo, useState } from "react";

import {
  getFAQ,
  updateFAQ,
  createFAQ,
  deleteFAQ,
  resetFAQ,
} from "../services/landing/faqService";

import { FAQContext } from "./FAQ-context";

export function FAQProvider({ children }) {
  const [faq, setFAQ] = useState(getFAQ());

  const handleUpdate = (id, data) => {
    setFAQ(updateFAQ(id, data));
  };

  const handleCreate = (item) => {
    setFAQ(createFAQ(item));
  };

  const handleDelete = (id) => {
    setFAQ(deleteFAQ(id));
  };

  const handleReset = () => {
    setFAQ(resetFAQ());
  };

  const value = useMemo(
    () => ({
      faq,
      updateFAQ: handleUpdate,
      createFAQ: handleCreate,
      deleteFAQ: handleDelete,
      resetFAQ: handleReset,
    }),
    [faq]
  );

  return (
    <FAQContext.Provider value={value}>
      {children}
    </FAQContext.Provider>
  );
}