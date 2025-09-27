const API_URL = "http://localhost:5000/api/notifs";

export const fetchNotifs = async () => {
    const res = await fetch(API_URL);
    return res.json();
};

export const getNotif = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error retrieving the Notif");
  return res.json();
};

export const createNotif = async (payload) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, 
    body: JSON.stringify(payload), 
  });

  if (!res.ok) throw new Error("Error creating notification");

  return res.json();
};

// For late returned
export const updateNotif = async (id, formData) => {
    const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData, 
  });
  if (!res.ok) throw new Error("Error updating notification");
  return res.json();
};

//For returned Notif
export const deleteNotif = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error while deleting");

  try {
    return await res.json();
  } catch {
    return true; 
  }
};


export const markNotifsAsSeen = async () => {
  const res = await fetch(`${API_URL}/markAsSeen`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Error updating notifications");
  return res.json();
};
