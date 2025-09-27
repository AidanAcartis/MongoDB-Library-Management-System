const API_URL = "http://localhost:5000/api/notifications";

// Retrieve all notifications from a user
export const fetchNotifications = async (userId) => {
  const res = await fetch(`${API_URL}/${userId}`);
  if (!res.ok) throw new Error("Error fetching notifications");
  return res.json();
};

// Mark a notification as read
export const markAsRead = async (notifId) => {
  const res = await fetch(`${API_URL}/${notifId}/read`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Error marking notification as read");
  return res.json();
};

export async function fetchUnreadCount(userId) {
  const res = await fetch(`${API_URL}/${userId}/unread`);
  return res.json();
}

export async function markNotificationRead(id) {
  await fetch(`${API_URL}/${id}/read`, { method: "PATCH" });
}
