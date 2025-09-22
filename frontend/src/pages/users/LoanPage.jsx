import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getBook } from "../../utils/api/books"; // ⚡ API pour récupérer un livre par ID
import { createNotif } from "../../utils/api/notifs";

function LoanPage() {
  const { bookId } = useParams(); // on récupère l'ID du livre dans l'URL
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    bookId: "",
    userId: "",
    userName: "",
    userEmail: "",
    bookTitle: "",
    bookCover: "",
    dateBorrowed: new Date().toISOString().split("T")[0], // aujourd'hui
    dateReturned: "",
    confirmation: "unseen",
  });

  // Charger les infos user + livre
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("Veuillez vous connecter pour emprunter un livre.");
      navigate("/login");
      return;
    }

    if (bookId) {
      getBook(bookId).then((book) => {
        setFormData((prev) => ({
          ...prev,
          bookId: book._id,
          bookTitle: book.title,
          bookCover: book.coverImage,
          userId: storedUser.id,
          userName: storedUser.name,
          userEmail: storedUser.email,
        }));
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [bookId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        bookId: formData.bookId,
        userId: formData.userId,
        dateBorrowed: formData.dateBorrowed,
        dateReturned: formData.dateReturned || null,
        confirmation: formData.confirmation,
      };

      await createNotif(payload);
      console.log("Payload envoyé :", payload);

      alert("Demande d’emprunt envoyée !");
      navigate("/users/home"); // retour à la liste des livres ou home
    } catch (err) {
      console.error("Erreur lors de la création du prêt :", err);
      alert("Impossible de créer le prêt."+ err.message);
      console.log(formData.bookId, formData.userId, formData.dateBorrowed, formData.dateReturned);

    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
        <div className="w-full max-w-4xl mt-10 p-6 bg-white rounded shadow ml-70">
        <h2 className="text-2xl font-semibold text-black mb-6 text-center">Nouvel Emprunt</h2>

        <div className="mb-6 text-center">
            {formData.bookCover && (
            <img
                  src={`http://localhost:5000${formData.bookCover}`}
                  alt={formData.bookTitle}
                  className="mx-auto mb-8 rounded max-h-96"
                />
            )}
            <h3 className="text-xl font-medium text-black mt-2">{formData.bookTitle}</h3>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col">
                <label className="text-black font-medium mb-1">Nom de l’utilisateur :</label>
                <input
                    type="text"
                    value={formData.userName}
                    disabled
                    className="border border-gray-300 rounded px-3 py-2 text-black bg-gray-100"
                />
                </div>

                <div className="flex flex-col">
                <label className="text-black font-medium mb-1">Email :</label>
                <input
                    type="email"
                    value={formData.userEmail}
                    disabled
                    className="border border-gray-300 rounded px-3 py-2 text-black bg-gray-100"
                />
                </div>

                <div className="flex flex-col">
                <label className="text-black font-medium mb-1">Date d’emprunt :</label>
                <input
                    type="date"
                    value={formData.dateBorrowed}
                    disabled
                    className="border border-gray-300 rounded px-3 py-2 text-black bg-gray-100"
                />
                </div>

                <div className="flex flex-col">
                <label className="text-black font-medium mb-1">Date de retour prévue :</label>
                <input
                    type="date"
                    name="dateReturned"
                    value={formData.dateReturned}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded px-3 py-2 text-black"
                />
                </div>

                <button
                type="submit"
                className="mt-4 bg-blue-600 text-white font-medium rounded px-4 py-2 hover:bg-blue-700 transition-colors"
                >
                Valider l’emprunt
                </button>
            </form>
        </div>

  );
}

export default LoanPage;
