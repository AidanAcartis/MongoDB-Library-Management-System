// src/pages/users/NotifDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getNotif } from "../../utils/api/notifs";

export default function NotifDetails() {
  const { id } = useParams(); // récupère l'ID depuis l'URL
  const [notif, setNotif] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNotif = async () => {
      try {
        const data = await getNotif(id); // fetch la notif par ID
        setNotif(data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger la notification");
      } finally {
        setLoading(false);
      }
    };
    loadNotif();
  }, [id]);

  if (loading) return <p className="p-6 mt-16 text-black">Chargement...</p>;
  if (error) return <p className="p-6 mt-16 text-red-500">{error}</p>;
  if (!notif) return <p className="p-6 mt-16 text-black">Notification introuvable</p>;

  return (
    <div className="p-6 mt-16">
      <h2 className="text-2xl font-bold text-black mb-4">Détail de la notification</h2>
      <div className="border p-4 text-black space-y-2 rounded shadow-md">
        <p><strong>ID :</strong> {notif._id}</p>
        <p><strong>Date emprunt :</strong> {notif.dateBorrowed ? new Date(notif.dateBorrowed).toLocaleDateString() : "—"}</p>
        <p><strong>Date retour :</strong> {notif.dateReturned ? new Date(notif.dateReturned).toLocaleDateString() : "—"}</p>
        <p><strong>État :</strong> {notif.confirmation}</p>
        {notif.bookId && (
          <div className="mt-2">
            <p><strong>Livre :</strong> {notif.bookId.title}</p>
            <p><strong>Auteur :</strong> {notif.bookId.author}</p>
            <p><strong>Catégorie :</strong> {notif.bookId.category}</p>
            {notif.bookId.coverImage && (
              <img
                src={`http://localhost:5000${notif.bookId.coverImage}`}
                alt={notif.bookId.title}
                className="w-24 h-32 object-cover mt-2 rounded"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
