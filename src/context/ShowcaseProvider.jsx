import { useMemo, useState } from "react";

import {
  getShowcase,
  resetShowcase,
  createShowcasePage,
  deleteShowcasePage,
  updateShowcasePage,
  reorderShowcase,
} from "../services/landing/showcaseService";

import { ShowcaseContext } from "./showcase-context";

export function ShowcaseProvider({ children }) {
  const [pages, setPages] = useState(getShowcase());

  const updatePage = (id, data) => {
    setPages(updateShowcasePage(id, data));
  };

  const createPage = (page) => {
    setPages(createShowcasePage(page));
  };

  const deletePage = (id) => {
    setPages(deleteShowcasePage(id));
  };

  const reorderPages = (items) => {
    setPages(reorderShowcase(items));
  };

  const restore = () => {
    setPages(resetShowcase());
  };

  const value = useMemo(
    () => ({
      pages,
      updatePage,
      createPage,
      deletePage,
      reorderPages,
      resetShowcase: restore,
    }),
    [pages]
  );

  return (
    <ShowcaseContext.Provider value={value}>
      {children}
    </ShowcaseContext.Provider>
  );
}