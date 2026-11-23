const STORAGE_KEY = "saas_core_navbar";

const defaultNavbar = {
  enabled: true,

  brandName: "SaaS Core Pro",

  company: "Premium React Admin Dashboard",

  logoText: "S",

  links: [
    {
      id: "features",

      label: "Features",

      href: "#features",

      enabled: true,
    },

    {
      id: "showcase",

      label: "Showcase",

      href: "#showcase",

      enabled: true,
    },

    {
      id: "pricing",

      label: "Pricing",

      href: "#pricing",

      enabled: true,
    },

    {
      id: "faq",

      label: "FAQ",

      href: "#faq",

      enabled: true,
    },
  ],

  showLogin: true,

  showRegister: true,

  loginText: "Login",

  registerText: "Get Started",

  dashboardText: "Dashboard",

  logoutText: "Logout",

  showAuthButtons: true,
};

export function getNavbar() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,

      JSON.stringify(defaultNavbar),
    );

    return defaultNavbar;
  }

  return JSON.parse(saved);
}

export function saveNavbar(data) {
  localStorage.setItem(
    STORAGE_KEY,

    JSON.stringify(data),
  );
}

export function updateNavbar(data) {
  const current = getNavbar();

  const updated = {
    ...current,

    ...data,
  };

  saveNavbar(updated);

  return updated;
}

export function resetNavbar() {
  saveNavbar(defaultNavbar);

  return defaultNavbar;
}
