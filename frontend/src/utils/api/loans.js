const API_URL = "http://localhost:5000/api/loans";

export const fetchLoans = async () => {
    const res = await fetch(API_URL);
    return res.json();
};

export const getLoan = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Erreur lors de la récupération du Loan");
  return res.json();
};

export const createLoan = async (payload) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // ⚡ important
    body: JSON.stringify(payload), // ⚡ important
  });

  if (!res.ok) throw new Error("Erreur lors de la création du loan");

  return res.json();
};

// For late returned
export const updateLoan = async (id, formData) => {
    const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData, // FormData permet d'envoyer fichiers + champs
  });
  if (!res.ok) throw new Error("Erreur lors de la mise à jour du loan");
  return res.json();
};

//For returned Loan
export const deleteLoan = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    return res.json();
};