
import { useMemo, useState } from "react";

import {
  getNavbar,
  updateNavbar,
  resetNavbar,
} from "../services/landing/navbarService";

import { NavbarContext } from "./navbar-context";

export function NavbarProvider({ children }) {
  const [navbar, setNavbar] = useState(getNavbar());

  const handleUpdate = (data) => {
    setNavbar(updateNavbar(data));
  };

  const handleReset = () => {
    setNavbar(resetNavbar());
  };

  const value = useMemo(
    () => ({
      navbar,
      updateNavbar: handleUpdate,
      resetNavbar: handleReset,
    }),
    [navbar]
  );

  return (
    <NavbarContext.Provider value={value}>
      {children}
    </NavbarContext.Provider>
  );
}

