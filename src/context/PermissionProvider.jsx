import { useState, useEffect, useContext } from "react";
import { PermissionContext } from "./permission-context";
import { AuthContext } from "./auth-context";
import { permissionModules } from "../data/permissions";
import { getRoles } from "../services/roleService";

const STORAGE_KEY = "saas_permissions";

const normalizeRole = (role) => {
  if (!role) return null;
  return String(role).toLowerCase();
};

const buildRolePermissions = (roleId) => {
  const rolePermissions = {};

  permissionModules.forEach((module) => {
    rolePermissions[module.id] = {};

    module.permissions.forEach((permission) => {
      rolePermissions[module.id][permission] =
        roleId === "owner";
    });
  });

  return rolePermissions;
};

const buildDefaultPermissions = (roles) => {
  const permissions = {};

  roles.forEach((role) => {
    permissions[role.id] = buildRolePermissions(role.id);
  });

  return permissions;
};

function loadPermissions(roles) {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    const defaults = buildDefaultPermissions(roles);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid permissions data");
    }

    return parsed;
  } catch (error) {
    console.error("Error loading permissions:", error);

    const defaults = buildDefaultPermissions(roles);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaults)
    );

    return defaults;
  }
}

const syncPermissionsWithRoles = (
  currentPermissions,
  roles
) => {
  const updatedPermissions = {
    ...currentPermissions,
  };

  let changed = false;

  // Add missing roles
  roles.forEach((role) => {
    if (!updatedPermissions[role.id]) {
      updatedPermissions[role.id] =
        buildRolePermissions(role.id);

      changed = true;
    }
  });

  // Remove permissions for deleted roles
  Object.keys(updatedPermissions).forEach((roleId) => {
    const roleExists = roles.some(
      (role) => role.id === roleId
    );

    if (!roleExists) {
      delete updatedPermissions[roleId];
      changed = true;
    }
  });

  return {
    permissions: updatedPermissions,
    changed,
  };
};

function PermissionProvider({ children }) {
  const { user } = useContext(AuthContext);

  const [roles, setRoles] = useState(() =>
    getRoles()
  );

  const [permissions, setPermissions] = useState(() =>
    loadPermissions(getRoles())
  );

  /*
   * Keep roles and permissions synchronized.
   *
   * When a custom role is added:
   * → create its permissions with all values false.
   *
   * When a custom role is deleted:
   * → remove its permissions.
   *
   * When a role is renamed:
   * → the ID remains the same, so its permissions remain untouched.
   */
  useEffect(() => {
    const syncRoles = () => {
      const updatedRoles = getRoles();

      setRoles(updatedRoles);

      setPermissions((currentPermissions) => {
        const result = syncPermissionsWithRoles(
          currentPermissions,
          updatedRoles
        );

        if (result.changed) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(result.permissions)
          );
        }

        return result.permissions;
      });
    };

    window.addEventListener(
      "rolesUpdated",
      syncRoles
    );

    return () => {
      window.removeEventListener(
        "rolesUpdated",
        syncRoles
      );
    };
  }, []);


  const savePermissions = (updatedPermissions) => {
    setPermissions(updatedPermissions);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedPermissions)
    );
  };

  /*
   * Get the effective role of the current user.
   *
   * Owner:
   * accountType = "owner"
   *
   * Normal account:
   * role = null until assigned from Users page.
   *
   * Assigned employee:
   * role = custom/system role.
   */
  const getEffectiveRole = (roleId = null) => {
    // Owner always has full permissions
    if (
      user?.accountType === "owner" ||
      normalizeRole(user?.role) === "owner"
    ) {
      return "owner";
    }

    // If a specific role was passed, use it
    if (roleId) {
      return normalizeRole(roleId);
    }

    // Otherwise use current user's assigned role
    return normalizeRole(user?.role);
  };

  const updatePermission = (
    roleId,
    moduleId,
    permission,
    value
  ) => {
    const normalizedRole = normalizeRole(roleId);

    if (!normalizedRole || normalizedRole === "owner") {
      return;
    }

    if (!permissions?.[normalizedRole]) {
      return;
    }

    const updated = {
      ...permissions,

      [normalizedRole]: {
        ...permissions[normalizedRole],

        [moduleId]: {
          ...permissions[normalizedRole]?.[moduleId],

          [permission]: Boolean(value),
        },
      },
    };

    savePermissions(updated);
  };

  const hasPermission = (
    roleId,
    moduleId,
    permission = "view"
  ) => {
    const effectiveRole = getEffectiveRole(roleId);

    // Owner has everything
    if (effectiveRole === "owner") {
      return true;
    }

    // Normal account with no assigned role
    if (!effectiveRole) {
      return false;
    }

    // Check role permissions
    return Boolean(
      permissions?.[effectiveRole]?.[moduleId]?.[permission]
    );
  };

  const resetRolePermissions = (roleId) => {
    const normalizedRole = normalizeRole(roleId);

    if (!normalizedRole || normalizedRole === "owner") {
      return;
    }

    if (!permissions?.[normalizedRole]) {
      return;
    }

    const updated = {
      ...permissions,

      [normalizedRole]:
        buildRolePermissions(normalizedRole),
    };

    savePermissions(updated);
  };

  return (
    <PermissionContext.Provider
      value={{
        permissions,
        roles,
        modules: permissionModules,
        updatePermission,
        hasPermission,
        resetRolePermissions,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
}

export default PermissionProvider;