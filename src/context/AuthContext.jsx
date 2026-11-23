import { useEffect, useState } from "react";
import { AuthContext } from "./auth-context";

import {
  notifyEmployeeAdded,
  notifyCustomerAccountChanged,
} from "../services/notificationService";

import { mockCustomerPortalData } from "../data/mockCustomerData";

function AuthProvider({ children }) {
  // =========================================================
  // LOAD USERS
  // =========================================================
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("saas_users");

    if (!savedUsers) {
      return [];
    }

    try {
      const parsed = JSON.parse(savedUsers);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Error parsing saas_users", e);
      return [];
    }
  });

  // =========================================================
  // GUEST MODE STATE
  // =========================================================
  const [isGuest, setIsGuest] = useState(() => {
    return localStorage.getItem("saas_core_is_guest") === "true";
  });

  // =========================================================
  // LOAD CURRENT SESSION
  // =========================================================
  const [user, setUser] = useState(() => {
    const savedGuestState =
      localStorage.getItem("saas_core_is_guest") === "true";

    if (savedGuestState) {
      const savedUser = localStorage.getItem("saas_core_user");

      if (savedUser) {
        try {
          return JSON.parse(savedUser);
        } catch (e) {
          console.error("Error parsing guest user", e);
        }
      }

      return {
        id: "guest-id",
        name: "Guest Administrator",
        email: "admin.guest@saascore.pro",
        role: "owner",
        accountType: "owner",
        isDemo: true,
      };
    }

    const savedSession = localStorage.getItem("saas_session");

    if (!savedSession) return null;

    try {
      const session = JSON.parse(savedSession);
      const savedUsers = localStorage.getItem("saas_users");

      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers);

        const found = parsedUsers.find((u) => u.id === session.userId);

        return found || null;
      }
    } catch (e) {
      console.error("Error parsing session or users", e);
    }

    return null;
  });

  useEffect(() => {
    localStorage.setItem("saas_core_is_guest", isGuest);

    if (isGuest && user) {
      localStorage.setItem("saas_core_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("saas_core_user");
    }
  }, [isGuest, user]);

  // =========================================================
  // LOGIN AS GUEST (Demo Mode)
  // =========================================================
  const loginAsGuest = (role = "admin") => {
    const isCustomerGuest = role === "customer";

    const guestUser = {
      id: "guest-" + role,

      name: isCustomerGuest
        ? mockCustomerPortalData.customer.fullName
        : "Guest Administrator",

      email: isCustomerGuest
        ? mockCustomerPortalData.customer.email
        : "admin.guest@saascore.pro",

      role: isCustomerGuest ? null : "owner",

      accountType: isCustomerGuest ? "customer" : "owner",

      jobTitle: isCustomerGuest
        ? "Standard Customer"
        : "Platform Administrator",

      status: "Active",
      avatar: isCustomerGuest ? mockCustomerPortalData.customer.avatar : "",

      avatarType: "initials",

      notifications: isCustomerGuest
        ? [...mockCustomerPortalData.notifications]
        : [],

      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Demo Login",
          description: `Logged in as Guest (${role})`,
          createdAt: new Date().toISOString(),
        },
      ],

      ...(isCustomerGuest && {
        portalData: {
          ...mockCustomerPortalData,
          customer: { ...mockCustomerPortalData.customer },
          subscription: { ...mockCustomerPortalData.subscription },
          invoices: [...mockCustomerPortalData.invoices],
          orders: [...mockCustomerPortalData.orders],
          products: [...mockCustomerPortalData.products],
          productSales: [...mockCustomerPortalData.productSales],
          services: [...mockCustomerPortalData.services],
          projects: [...mockCustomerPortalData.projects],
          notifications: [...mockCustomerPortalData.notifications],
        },
      }),

      isDemo: true,
    };

    setIsGuest(true);
    setUser(guestUser);

    return {
      success: true,
      user: guestUser,
    };
  };

  // =========================================================
  // SYNC EXTERNAL NOTIFICATIONS
  // =========================================================
  useEffect(() => {
    if (isGuest) return;

    const syncUsers = () => {
      const savedUsers = localStorage.getItem("saas_users");

      if (!savedUsers) return;

      try {
        const parsedUsers = JSON.parse(savedUsers);

        if (!Array.isArray(parsedUsers)) return;

        setUsers(parsedUsers);

        if (user?.id) {
          const freshUser = parsedUsers.find((u) => u.id === user.id);

          if (freshUser) {
            setUser(freshUser);
          }
        }
      } catch (error) {
        console.error("Error syncing users:", error);
      }
    };

    const handleNotificationsUpdated = () => {
      syncUsers();
    };

    const handleStorageChange = (event) => {
      if (event.key !== "saas_users") return;

      syncUsers();
    };

    window.addEventListener("notificationsUpdated", handleNotificationsUpdated);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        "notificationsUpdated",
        handleNotificationsUpdated,
      );

      window.removeEventListener("storage", handleStorageChange);
    };
  }, [user?.id, isGuest]);

  // =========================================================
  // LOGIN
  // =========================================================
  const login = (email, password) => {
    setIsGuest(false);

    localStorage.removeItem("saas_core_is_guest");
    localStorage.removeItem("saas_core_user");

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const foundUser = localUsers.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser?.status === "Suspended") {
      return {
        success: false,
        message: "Account suspended",
      };
    }

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }

    const session = {
      token: crypto.randomUUID(),
      userId: foundUser.id,
    };

    localStorage.setItem("saas_session", JSON.stringify(session));

    const updatedUsers = localUsers.map((u) =>
      u.id === foundUser.id
        ? {
            ...u,
            activityLog: [
              {
                id: crypto.randomUUID(),
                action: "Login",
                description: "User logged in",
                createdAt: new Date().toISOString(),
              },
              ...(u.activityLog || []),
            ],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const freshUser = updatedUsers.find((u) => u.id === foundUser.id);

    setUser(freshUser);

    return {
      success: true,
      user: freshUser,
    };
  };

  // =========================================================
  // REGISTER
  // =========================================================
  const register = (name, email, password) => {
    setIsGuest(false);

    localStorage.removeItem("saas_core_is_guest");
    localStorage.removeItem("saas_core_user");

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || [];

    const existingUser = localUsers.find((u) => u.email === email);

    if (existingUser) {
      return {
        success: false,
        message: "Email already exists",
      };
    }

    if (!password || password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters",
      };
    }

    const isFirstAccount = localUsers.length === 0;

    const accountType = isFirstAccount ? "owner" : "normal";

    const role = isFirstAccount ? "owner" : null;

    const status = "Active";

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      accountType,
      role,
      jobTitle: "",
      avatar: "",
      avatarType: "initials",
      status,
      phone: "",
      baseSalary: 0,
      allowances: 0,
      deductions: 0,
      twoFactor: false,
      language: "en",
      theme: "light",
      emailNotifications: false,
      notifications: [],
      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Account Created",
          description: isFirstAccount
            ? "Owner account created"
            : "Normal account created",
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...localUsers, newUser];

    if (isFirstAccount) {
      localStorage.setItem("saas_owner_created", "true");
    }

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const session = {
      token: crypto.randomUUID(),
      userId: newUser.id,
    };

    localStorage.setItem("saas_session", JSON.stringify(session));

    setUser(newUser);

    return {
      success: true,
      user: newUser,
    };
  };

  // =========================================================
  // ADD EMPLOYEE
  // =========================================================
  const addEmployee = (employeeData) => {
    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || [];

    const {
      name,
      email,
      password,
      role = "User",
      jobTitle,
      status = "Active",
      phone = "",
      baseSalary = 0,
      allowances = 0,
      deductions = 0,
    } = employeeData || {};

    if (!name || !name.trim()) {
      return {
        success: false,
        message: "Name is required",
      };
    }

    if (!email || !email.trim()) {
      return {
        success: false,
        message: "Email is required",
      };
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = localUsers.find(
      (u) => u.email?.trim().toLowerCase() === normalizedEmail,
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already exists",
      };
    }

    if (!password || password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters",
      };
    }

    if (!jobTitle || !jobTitle.trim()) {
      return {
        success: false,
        message: "Job title is required",
      };
    }

    const newEmployee = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      password,
      accountType: "employee",
      role,
      jobTitle: jobTitle.trim(),
      status,
      phone: phone.trim(),
      baseSalary: Number(baseSalary) || 0,
      allowances: Number(allowances) || 0,
      deductions: Number(deductions) || 0,
      avatar: "",
      avatarType: "initials",
      twoFactor: false,
      language: "en",
      theme: "light",
      emailNotifications: false,
      notifications: [],
      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Employee Added",
          description: `Employee account created as ${jobTitle.trim()}`,
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...localUsers, newEmployee];

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    notifyEmployeeAdded({
      employeeName: newEmployee.name,
      email: newEmployee.email,
      jobTitle: newEmployee.jobTitle,
      role: newEmployee.role,
    });

    return {
      success: true,
      user: newEmployee,
    };
  };

  // =========================================================
  // ASSIGN EXISTING NORMAL ACCOUNT AS EMPLOYEE
  // =========================================================
  const assignNormalAccountAsEmployee = ({
    userId,
    role = "User",
    jobTitle,
    status = "Active",
    phone = "",
    baseSalary = 0,
    allowances = 0,
    deductions = 0,
  }) => {
    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || [];

    const targetUser = localUsers.find((u) => u.id === userId);

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (targetUser.accountType !== "normal") {
      return {
        success: false,
        message: "Only normal accounts can be assigned as employees",
      };
    }

    if (!jobTitle || !jobTitle.trim()) {
      return {
        success: false,
        message: "Job title is required",
      };
    }

    const activity = {
      id: crypto.randomUUID(),
      action: "Employee Assigned",
      description: `Normal account assigned as ${jobTitle.trim()}`,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = localUsers.map((u) =>
      u.id === userId
        ? {
            ...u,
            accountType: "employee",
            role,
            jobTitle: jobTitle.trim(),
            status,
            phone: phone.trim(),
            baseSalary: Number(baseSalary) || 0,
            allowances: Number(allowances) || 0,
            deductions: Number(deductions) || 0,
            activityLog: [activity, ...(u.activityLog || [])],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    if (user?.id === userId) {
      setUser(updatedUsers.find((u) => u.id === userId));
    }

    const assignedEmployee = updatedUsers.find((u) => u.id === userId);

    notifyEmployeeAdded({
      employeeName: assignedEmployee?.name,
      email: assignedEmployee?.email,
      jobTitle: assignedEmployee?.jobTitle,
      role: assignedEmployee?.role,
    });

    return {
      success: true,
      user: assignedEmployee,
    };
  };

  // =========================================================
  // ADD CUSTOMER
  // =========================================================
  const addCustomer = (customerData) => {
    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || [];

    const {
      name,
      email,
      password,
      phone = "",
      status = "Active",
    } = customerData || {};

    if (!name || !name.trim()) {
      return {
        success: false,
        message: "Name is required",
      };
    }

    if (!email || !email.trim()) {
      return {
        success: false,
        message: "Email is required",
      };
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = localUsers.find(
      (u) => u.email?.trim().toLowerCase() === normalizedEmail,
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already exists",
      };
    }

    if (!password || password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters",
      };
    }

    const newCustomer = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      password,
      accountType: "customer",
      role: null,
      jobTitle: "",
      avatar: "",
      avatarType: "initials",
      status,
      phone: phone.trim(),
      baseSalary: 0,
      allowances: 0,
      deductions: 0,
      twoFactor: false,
      language: "en",
      theme: "light",
      emailNotifications: false,
      notifications: [],
      notificationPreferences: {
        order: true,
        payment: true,
        subscription: true,
        support: true,
        account: true,
      },
      activityLog: [
        {
          id: crypto.randomUUID(),
          action: "Customer Added",
          description: "Customer account created from CRM",
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...localUsers, newCustomer];

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    return {
      success: true,
      user: newCustomer,
    };
  };

  // =========================================================
  // UPDATE PROFILE
  // =========================================================
  const updateProfile = (updatedData) => {
    if (!user) return;

    if (isGuest) {
      setUser((prev) => ({ ...prev, ...updatedData }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const currentUser = localUsers.find((u) => u.id === user.id);

    if (!currentUser) return;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            ...updatedData,
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const freshUser = updatedUsers.find((u) => u.id === user.id);

    setUser(freshUser);
  };

  // =========================================================
  // UPDATE USER
  // =========================================================
  const updateUser = (userId, updatedData) => {
    if (isGuest) return user;

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const targetUser = localUsers.find((u) => u.id === userId);

    if (!targetUser) {
      return undefined;
    }

    const isCustomer = targetUser.accountType === "customer";

    const passwordChanged =
      Object.prototype.hasOwnProperty.call(updatedData || {}, "password") &&
      typeof updatedData.password === "string" &&
      updatedData.password.length > 0 &&
      updatedData.password !== targetUser.password;

    const updatedUsers = localUsers.map((u) =>
      u.id === userId
        ? {
            ...u,
            ...updatedData,
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const updatedUser = updatedUsers.find((u) => u.id === userId);

    if (user?.id === userId) {
      setUser(updatedUser);
    }

    if (
      isCustomer &&
      passwordChanged &&
      targetUser.password !== updatedUser.password
    ) {
      notifyCustomerAccountChanged({
        userId: updatedUser.id,
        email: updatedUser.email,
        changeType: "password",
      });
    }

    return updatedUser;
  };

  // =========================================================
  // DELETE USER
  // =========================================================
  const deleteUser = (userId) => {
    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const targetUser = localUsers.find((u) => u.id === userId);

    if (!targetUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (user?.id === userId) {
      return {
        success: false,
        message: "You cannot delete your own account",
      };
    }

    const updatedUsers = localUsers.filter((u) => u.id !== userId);

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    return {
      success: true,
      user: targetUser,
    };
  };

  // =========================================================
  // ADD NOTIFICATION
  // =========================================================
  const addNotification = (title, message) => {
    if (!user) return;

    const notification = {
      id: crypto.randomUUID(),
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };

    if (isGuest) {
      setUser((prev) => ({
        ...prev,
        notifications: [notification, ...(prev.notifications || [])],
      }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            notifications: [notification, ...(u.notifications || [])],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // MARK NOTIFICATION AS READ
  // =========================================================
  const markNotificationAsRead = (notificationId) => {
    if (!user) return;

    if (isGuest) {
      setUser((prev) => ({
        ...prev,
        notifications: (prev.notifications || []).map((n) =>
          n.id === notificationId ? { ...n, read: true } : n,
        ),
      }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            notifications: (u.notifications || []).map((n) =>
              n.id === notificationId
                ? {
                    ...n,
                    read: true,
                  }
                : n,
            ),
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // MARK ALL NOTIFICATIONS AS READ
  // =========================================================
  const markAllNotificationsAsRead = () => {
    if (!user) return;

    if (isGuest) {
      setUser((prev) => ({
        ...prev,
        notifications: (prev.notifications || []).map((n) => ({
          ...n,
          read: true,
        })),
      }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            notifications: (u.notifications || []).map((n) => ({
              ...n,
              read: true,
            })),
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // DELETE NOTIFICATION
  // =========================================================
  const deleteNotification = (notificationId) => {
    if (!user) return;

    if (isGuest) {
      setUser((prev) => ({
        ...prev,
        notifications: (prev.notifications || []).filter(
          (n) => n.id !== notificationId,
        ),
      }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            notifications: (u.notifications || []).filter(
              (n) => n.id !== notificationId,
            ),
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // CLEAR ALL NOTIFICATIONS
  // =========================================================
  const clearAllNotifications = () => {
    if (!user) return;

    if (isGuest) {
      setUser((prev) => ({ ...prev, notifications: [] }));
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            notifications: [],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // UPDATE NOTIFICATION PREFERENCES
  // =========================================================
  const updateNotificationPreferences = (preferences) => {
    if (!user) {
      return { success: false, message: "User not found" };
    }

    if (isGuest) {
      const updatedPrefs = {
        order: true,
        payment: true,
        subscription: true,
        support: true,
        account: true,
        ...(preferences || {}),
      };

      setUser((prev) => ({
        ...prev,
        notificationPreferences: updatedPrefs,
      }));

      return { success: true, preferences: updatedPrefs };
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const currentUser = localUsers.find((u) => u.id === user.id);

    if (!currentUser) {
      return { success: false, message: "User not found" };
    }

    const currentPreferences = currentUser.notificationPreferences || {
      order: true,
      payment: true,
      subscription: true,
      support: true,
      account: true,
    };

    const updatedPreferences = {
      ...currentPreferences,
      ...(preferences || {}),
    };

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? { ...u, notificationPreferences: updatedPreferences }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const freshUser = updatedUsers.find((u) => u.id === user.id);

    setUser(freshUser);

    return { success: true, preferences: updatedPreferences };
  };

  // =========================================================
  // UPDATE PASSWORD
  // =========================================================
  const updatePassword = (currentPassword, newPassword) => {
    if (isGuest) {
      return { success: true };
    }

    if (!user || user.password !== currentPassword) {
      return {
        success: false,
        message: "Wrong password",
      };
    }

    if (!newPassword || newPassword.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters",
      };
    }

    if (newPassword === currentPassword) {
      return {
        success: false,
        message: "New password must be different from the current password",
      };
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const currentUser = localUsers.find((u) => u.id === user.id);

    if (!currentUser) {
      return {
        success: false,
        message: "User not found",
      };
    }

    if (newPassword === currentUser.password) {
      return {
        success: false,
        message: "New password must be different from the current password",
      };
    }

    const activity = {
      id: crypto.randomUUID(),
      action: "Password Changed",
      description: "Password updated successfully",
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            password: newPassword,
            activityLog: [activity, ...(u.activityLog || [])],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    const freshUser = updatedUsers.find((u) => u.id === user.id);

    setUser(freshUser);

    if (
      currentUser.accountType === "customer" &&
      currentUser.password !== freshUser.password
    ) {
      notifyCustomerAccountChanged({
        userId: freshUser.id,
        email: freshUser.email,
        changeType: "password",
      });
    }

    return {
      success: true,
    };
  };

  // =========================================================
  // LOGOUT
  // =========================================================
  const logout = () => {
    if (isGuest) {
      setIsGuest(false);
      setUser(null);

      localStorage.removeItem("saas_core_is_guest");
      localStorage.removeItem("saas_core_user");

      return;
    }

    if (user) {
      const localUsers =
        JSON.parse(localStorage.getItem("saas_users")) || users;

      const updatedUsers = localUsers.map((u) =>
        u.id === user.id
          ? {
              ...u,
              activityLog: [
                {
                  id: crypto.randomUUID(),
                  action: "Logout",
                  description: "User logged out",
                  createdAt: new Date().toISOString(),
                },
                ...(u.activityLog || []),
              ],
            }
          : u,
      );

      localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

      setUsers(updatedUsers);
    }

    localStorage.removeItem("saas_session");

    setUser(null);
  };

  // =========================================================
  // ADD ACTIVITY
  // =========================================================
  const addActivity = (action, description) => {
    if (!user) return;

    const activity = {
      id: crypto.randomUUID(),
      action,
      description,
      createdAt: new Date().toISOString(),
    };

    if (isGuest) {
      setUser((prev) => ({
        ...prev,
        activityLog: [activity, ...(prev.activityLog || [])],
      }));

      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("saas_users")) || users;

    const updatedUsers = localUsers.map((u) =>
      u.id === user.id
        ? {
            ...u,
            activityLog: [activity, ...(u.activityLog || [])],
          }
        : u,
    );

    localStorage.setItem("saas_users", JSON.stringify(updatedUsers));

    setUsers(updatedUsers);

    setUser(updatedUsers.find((u) => u.id === user.id));
  };

  // =========================================================
  // PROVIDER
  // =========================================================
  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        setUsers,
        isGuest,
        loginAsGuest,

        updateUser,
        addEmployee,
        assignNormalAccountAsEmployee,
        deleteUser,
        addCustomer,

        isAuthenticated: !!user,

        loading: false,

        login,
        register,
        logout,

        updateProfile,
        updatePassword,
        updateNotificationPreferences,
        addNotification,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        deleteNotification,
        clearAllNotifications,

        addActivity,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
