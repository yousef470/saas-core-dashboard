
// =========================================================
// GET ALL USERS
// =========================================================

export const getUsers = () => {
  const savedUsers = localStorage.getItem("saas_users");

  if (!savedUsers) {
    return [];
  }

  try {
    const parsedUsers = JSON.parse(savedUsers);

    return Array.isArray(parsedUsers)
      ? parsedUsers
      : [];
  } catch (error) {
    console.error(
      "Error parsing saas_users:",
      error
    );

    return [];
  }
};


// =========================================================
// ADD USER
// =========================================================

export const addUser = (newUser) => {
  const users = getUsers();

  const firstLetter = newUser.name
    ? newUser.name.charAt(0).toUpperCase()
    : "U";

  const premiumAvatar =
    `https://ui-avatars.com/api/?name=${firstLetter}` +
    `&background=6366f1` +
    `&color=fff` +
    `&rounded=true` +
    `&bold=true`;

  const createdUser = {
    ...newUser,

    id: crypto.randomUUID(),

    avatar:
      newUser.avatar || premiumAvatar,

    createdAt:
      newUser.createdAt ||
      new Date().toISOString(),
  };

  const updatedUsers = [
    ...users,
    createdUser,
  ];

  localStorage.setItem(
    "saas_users",
    JSON.stringify(updatedUsers)
  );

  return updatedUsers;
};


// =========================================================
// UPDATE USER
// =========================================================

export const updateUser = (updatedUser) => {
  const users = getUsers();

  const updatedUsers = users.map((user) =>
    user.id === updatedUser.id
      ? {
          ...user,
          ...updatedUser,
        }
      : user
  );

  localStorage.setItem(
    "saas_users",
    JSON.stringify(updatedUsers)
  );

  return updatedUsers;
};


// =========================================================
// DELETE USER
// =========================================================

export const deleteUser = (userId) => {
  const users = getUsers();

  const updatedUsers = users.filter(
    (user) => user.id !== userId
  );

  localStorage.setItem(
    "saas_users",
    JSON.stringify(updatedUsers)
  );

  return updatedUsers;
};

