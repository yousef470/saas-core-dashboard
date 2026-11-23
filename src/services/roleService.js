
const STORAGE_KEY = "saas_roles";

const DEFAULT_ROLES = [
  {
    id: "owner",
    name: {
      en: "Owner",
      ar: "المالك",
    },
    system: true,
  },
  {
    id: "admin",
    name: {
      en: "Admin",
      ar: "المسؤول",
    },
    system: true,
  },
  {
    id: "editor",
    name: {
      en: "Editor",
      ar: "المحرر",
    },
    system: true,
  },
  {
    id: "user",
    name: {
      en: "User",
      ar: "المستخدم",
    },
    system: true,
  },
];

const normalizeRoleName = (name) => {
  // New format:
  // { en: "...", ar: "..." }
  if (
    name &&
    typeof name === "object"
  ) {
    return {
      en: String(name.en || "").trim(),
      ar: String(name.ar || "").trim(),
    };
  }

  // Legacy format:
  // "Admin"
  const legacyName = String(name || "").trim();

  return {
    en: legacyName,
    ar: legacyName,
  };
};

const normalizeRoles = (roles) => {
  if (!Array.isArray(roles)) {
    return [...DEFAULT_ROLES];
  }

  return roles
    .filter(
      (role) =>
        role &&
        typeof role === "object" &&
        role.id &&
        role.name
    )
    .map((role) => {
      const name = normalizeRoleName(role.name);

      return {
        id: String(role.id)
          .trim()
          .toLowerCase(),

        name,

        system: Boolean(role.system),
      };
    })
    .filter(
      (role, index, array) =>
        role.id &&
        (role.name.en || role.name.ar) &&
        array.findIndex(
          (item) => item.id === role.id
        ) === index
    );
};

export const getRoles = () => {
  const saved = localStorage.getItem(
    STORAGE_KEY
  );

  if (!saved) {
    const defaults = [...DEFAULT_ROLES];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }

  try {
    const parsed = JSON.parse(saved);

    const roles = normalizeRoles(parsed);

    if (roles.length === 0) {
      const defaults = [...DEFAULT_ROLES];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaults)
      );

      return defaults;
    }

    // Automatically migrate old role format
    // to the new bilingual format.
    const normalizedSaved = JSON.stringify(
      roles
    );

    if (normalizedSaved !== saved) {
      localStorage.setItem(
        STORAGE_KEY,
        normalizedSaved
      );
    }

    return roles;
  } catch (error) {
    console.error(
      "Error loading roles:",
      error
    );

    const defaults = [...DEFAULT_ROLES];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }
};

const saveRoles = (roles) => {
  const normalizedRoles =
    normalizeRoles(roles);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(normalizedRoles)
  );

  window.dispatchEvent(
    new CustomEvent("rolesUpdated")
  );

  return normalizedRoles;
};

const normalizeNameInput = (name) => {
  if (
    !name ||
    typeof name !== "object"
  ) {
    return {
      en: "",
      ar: "",
    };
  }

  return {
    en: String(name.en || "").trim(),
    ar: String(name.ar || "").trim(),
  };
};

const roleNamesMatch = (
  roleName,
  newName
) => {
  const existing = normalizeRoleName(
    roleName
  );

  const incoming =
    normalizeNameInput(newName);

  const existingEn =
    existing.en.toLowerCase();

  const existingAr =
    existing.ar.toLowerCase();

  const incomingEn =
    incoming.en.toLowerCase();

  const incomingAr =
    incoming.ar.toLowerCase();

  return (
    (incomingEn &&
      (existingEn === incomingEn ||
        existingAr === incomingEn)) ||
    (incomingAr &&
      (existingAr === incomingAr ||
        existingEn === incomingAr))
  );
};

export const addRole = (name) => {
  const normalizedName =
    normalizeNameInput(name);

  if (
    !normalizedName.en ||
    !normalizedName.ar
  ) {
    return {
      success: false,
      message:
        "English and Arabic role names are required.",
    };
  }

  const currentRoles = getRoles();

  const exists = currentRoles.some(
    (role) =>
      roleNamesMatch(
        role.name,
        normalizedName
      )
  );

  if (exists) {
    return {
      success: false,
      message:
        "Role already exists.",
    };
  }

  const id = normalizedName.en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  let uniqueId = id || "custom-role";
  let counter = 2;

  while (
    currentRoles.some(
      (role) =>
        role.id === uniqueId
    )
  ) {
    uniqueId = `${id || "custom-role"}-${counter}`;
    counter += 1;
  }

  const newRole = {
    id: uniqueId,

    name: {
      en: normalizedName.en,
      ar: normalizedName.ar,
    },

    system: false,
  };

  const updatedRoles = [
    ...currentRoles,
    newRole,
  ];

  const savedRoles =
    saveRoles(updatedRoles);

  return {
    success: true,
    role: newRole,
    roles: savedRoles,
  };
};

export const updateRole = (
  roleId,
  newName
) => {
  const normalizedId = String(
    roleId || ""
  )
    .trim()
    .toLowerCase();

  const normalizedName =
    normalizeNameInput(newName);

  if (
    !normalizedId ||
    !normalizedName.en ||
    !normalizedName.ar
  ) {
    return {
      success: false,
      message:
        "English and Arabic role names are required.",
    };
  }

  const currentRoles = getRoles();

  const roleIndex =
    currentRoles.findIndex(
      (role) =>
        role.id === normalizedId
    );

  if (roleIndex === -1) {
    return {
      success: false,
      message: "Role not found.",
    };
  }

  if (
    currentRoles[roleIndex].system
  ) {
    return {
      success: false,
      message:
        "System roles cannot be modified.",
    };
  }

  const duplicate =
    currentRoles.some(
      (role, index) =>
        index !== roleIndex &&
        roleNamesMatch(
          role.name,
          normalizedName
        )
    );

  if (duplicate) {
    return {
      success: false,
      message:
        "Role already exists.",
    };
  }

  const updatedRoles = [
    ...currentRoles,
  ];

  updatedRoles[roleIndex] = {
    ...updatedRoles[roleIndex],

    name: {
      en: normalizedName.en,
      ar: normalizedName.ar,
    },
  };

  const savedRoles =
    saveRoles(updatedRoles);

  return {
    success: true,
    role: updatedRoles[roleIndex],
    roles: savedRoles,
  };
};

export const deleteRole = (
  roleId
) => {
  const normalizedId = String(
    roleId || ""
  )
    .trim()
    .toLowerCase();

  if (!normalizedId) {
    return {
      success: false,
      message: "Role is required.",
    };
  }

  const currentRoles = getRoles();

  const role = currentRoles.find(
    (item) =>
      item.id === normalizedId
  );

  if (!role) {
    return {
      success: false,
      message: "Role not found.",
    };
  }

  if (role.system) {
    return {
      success: false,
      message:
        "System roles cannot be deleted.",
    };
  }

  const updatedRoles =
    currentRoles.filter(
      (item) =>
        item.id !== normalizedId
    );

  const savedRoles =
    saveRoles(updatedRoles);

  return {
    success: true,
    roles: savedRoles,
  };
};

export const resetRoles = () => {
  const defaults = [
    ...DEFAULT_ROLES,
  ];

  const savedRoles =
    saveRoles(defaults);

  return savedRoles;
};

export { DEFAULT_ROLES };

export default getRoles;

