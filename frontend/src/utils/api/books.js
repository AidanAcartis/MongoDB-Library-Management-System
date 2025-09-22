const API_URL = "http://localhost:5000/api/books";

export const fetchBooks = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Erreur lors de la récupération du livre");
  return res.json();
};

export const createBook = async (formData) => {
  const res = await fetch(API_URL, { method: "POST", body: formData });
  return res.json();
};

export const updateBook = async (id, formData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData, // FormData permet d'envoyer fichiers + champs
  });
  if (!res.ok) throw new Error("Erreur lors de la mise à jour du livre");
  return res.json();
};

export const deleteBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};
