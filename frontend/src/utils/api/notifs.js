const API_URL = "http://localhost:5000/api/notifs";

export const fetchNotifs = async () => {
    const res = await fetch(API_URL);
    return res.json();
};

export const getNotif = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Erreur lors de la récupération du Notif");
  return res.json();
};

export const createNotif = async (payload) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // ⚡ important
    body: JSON.stringify(payload), // ⚡ important
  });

  if (!res.ok) throw new Error("Erreur lors de la création du notif");

  return res.json();
};

// For late returned
export const updateNotif = async (id, formData) => {
    const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData, // FormData permet d'envoyer fichiers + champs
  });
  if (!res.ok) throw new Error("Erreur lors de la mise à jour du notif");
  return res.json();
};

//For returned Notif
export const deleteNotif = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    return res.json();
};