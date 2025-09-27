const API_URL = "http://localhost:5000/api/books";

export const fetchBooks = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error retrieving book");
  return res.json();
};

export const createBook = async (formData) => {
  const res = await fetch(API_URL, { method: "POST", body: formData });
  return res.json();
};

export const updateBook = async (id, formData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData, // FormData allows to send files + fields
  });
  if (!res.ok) throw new Error("Error updating book");
  return res.json();
};

export const deleteBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};

export const updateBookStatus = async (id, available) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH", // on utilise PATCH car on modifie un champ
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ available }),
  });
  if (!res.ok) throw new Error("Error updating book status");
  return res.json();
};

export const borrowBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}/borrow`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Error reducing stock");
  return res.json();
};

