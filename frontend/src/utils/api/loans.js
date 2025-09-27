const API_URL = "http://localhost:5000/api/loans";

export const fetchLoans = async () => {
    const res = await fetch(API_URL);
    return res.json();
};

export const getLoan = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error retrieving the loan");
  return res.json();
};

export const createLoan = async (payload) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, 
    body: JSON.stringify(payload), 
  });

  if (!res.ok) throw new Error("Error creating loan");

  return res.json();
};

// For late returned
export const updateLoan = async (id, formData) => {
    const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData,
  });
  if (!res.ok) throw new Error("Error updating loan");
  return res.json();
};

//For returned Loan
export const deleteLoan = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    return res.json();
};

// Mark loan as returned
export const returnLoan = async (id) => {
  const res = await fetch(`${API_URL}/${id}/return`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      dateReturned: new Date().toISOString()
    })
  });

  if (!res.ok) throw new Error("Error returning loan");
  return res.json();
};
