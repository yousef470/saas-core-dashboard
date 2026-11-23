export const defaultRoles = [
  {
    id: "owner",
    name: "Owner",
    system: true,
  },

  {
    id: "admin",
    name: "Admin",
    system: false,
  },

  {
    id: "editor",
    name: "Editor",
    system: false,
  },

  {
    id: "user",
    name: "User",
    system: false,
  },
];

export const permissionModules = [
  {
    id: "dashboard",
    name: "Dashboard",
    permissions: ["view"],
  },

  {
    id: "crm",
    name: "CRM",
    permissions: ["view", "create", "edit", "delete"],
  },

  {
    id: "crm_workspace",
    name: "CRM Workspace",
    permissions: ["view", "manage"],
  },

  {
    id: "analytics",
    name: "Analytics",
    permissions: ["view"],
  },

  {
    id: "users",
    name: "Users",
    permissions: [
      "view",
      "create",
      "edit",
      "delete",
      "manage",
    ],
  },

  {
    id: "billing",
    name: "Billing",
    permissions: ["view", "manage"],
  },

  {
    id: "landing",
    name: "Landing",
    permissions: ["view", "edit", "manage"],
  },

  {
    id: "settings",
    name: "Settings",
    permissions: ["view", "manage"],
  },

  {
    id: "kanban",
    name: "Kanban",
    permissions: ["view", "create", "edit", "delete"],
  },

  {
    id: "chat",
    name: "Chat",
    permissions: ["view", "create", "delete"],
  },

  {
    id: "calendar",
    name: "Calendar",
    permissions: ["view", "create", "edit", "delete"],
  },

  {
    id: "components",
    name: "Components",
    permissions: ["view"],
  },

  {
    id: "products",
    name: "Products",
    permissions: ["view", "create", "edit", "delete"],
  },

  {
    id: "orders",
    name: "Orders",
    permissions: [
      "view",
      "create",
      "edit",
      "delete",
      "manage",
    ],
  },

  {
    id: "profile",
    name: "Profile",
    permissions: ["view", "edit"],
  },
];