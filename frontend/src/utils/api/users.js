const API_URL = "http://localhost:5000/api/users";

// Helper to add the Authorization header
const getAuthHeaders = () => {
  const token = localStorage.getItem("token"); // or AsyncStorage if React Native
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// Recover all users (admin only)
export const fetchUsers = async () => {
  const res = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error retrieving users");
  return res.json();
};

// Retrieve a user by ID
export const fetchUser = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("User not found");
  return res.json();
};

// Create a user (signup → no need for authMiddleware)
export const createUser = async (userData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error("Error creating user");
  return res.json();
};

// Update a user (only their profile or admin)
export const updateUser = async (id, userData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error("Error updating user");
  return res.json();
};

// Delete a user (super-admin only)
export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Error deleting user");
  return res.json();
};
