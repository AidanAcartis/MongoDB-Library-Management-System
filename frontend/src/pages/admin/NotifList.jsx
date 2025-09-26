// src/pages/users/NotifList.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { deleteNotif, getNotif } from "../../utils/api/notifs";
import { createLoan } from "../../utils/api/loans";

function NotifList({ notifs = [], onAccept, onRefuse }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    try {
      await deleteNotif(id);
      if (onRefuse) onRefuse();
    } catch (err) {
      console.error("Erreur lors de la suppression de la notif :", err);
      alert("Impossible de supprimer la notification : " + err.message);
    }
  };

  const handleSubmit = async (id) => {
    try {
      // Charger les détails de la notif
      const notif = await getNotif(id);

      // Préparer les données pour le prêt
      const payload = {
        bookId: notif.bookId,
        userId: notif.userId,
        dateBorrowed:
          notif.dateBorrowed || new Date().toISOString().split("T")[0],
        dateDue: new Date().toISOString().split("T")[0],
        dateReturned: notif.dateReturned || null,
        status: "borrowed",
      };

      console.log("Payload envoyé :", payload);

      // Créer le prêt
      await createLoan(payload);

      alert("Emprunt ajouté !");
      //if (onAccept) onAccept();

      await deleteNotif(id);
      //if (onRefuse) onRefuse();
     // navigate("/admin/home"); // redirection
    } catch (err) {
      console.error("Erreur lors de la création du prêt :", err);
      alert("Impossible de créer le prêt : " + err.message);
    }
  };

  // Sécurité : forcer un tableau
  const safeNotifs = Array.isArray(notifs) ? notifs : [];
  const totalPages = Math.max(1, Math.ceil(safeNotifs.length / itemsPerPage));
  const paginatedNotifs = safeNotifs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (safeNotifs.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        Aucune notification disponible
      </div>
    );
  }

  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-screen px-4 mt-24">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded ">
          <div className="rounded-t mb-0 px-4 py-3 border-0">
            <div className="flex flex-wrap items-center justify-between w-full">
              <div className="relative w-full px-4 max-w-full flex-grow flex-1">
                <h3 className="font-semibold text-base text-black">
                  Notifications
                </h3>
              </div>
            </div>
          </div>

          <div className="block w-full overflow-x-auto">
            <table className="items-center bg-transparent w-full border-collapse ">
              <thead>
                <tr>
                  <th className="px-6 py-3 border border-solid border-blueGray-100 text-xs uppercase font-semibold text-left text-black">
                    ID
                  </th>
                  <th className="px-6 py-3 border border-solid border-blueGray-100 text-xs uppercase font-semibold text-left text-black">
                    Date
                  </th>
                  <th className="px-6 py-3 border border-solid border-blueGray-100 text-xs uppercase font-semibold text-left text-black">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedNotifs.map((notif) => (
                  <tr key={notif._id}>
                    <td className="border-t px-6 py-4 text-xs text-black">
                      {notif._id}
                    </td>
                    <td className="border-t px-6 py-4 text-xs text-black">
                      {notif.dateBorrowed
                        ? new Date(notif.dateBorrowed).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="border-t px-6 py-4 text-xs text-black space-x-4">
                      <Link
                        className="text-blue-500 hover:text-blue-600"
                        to={`/admin/notifDetail/${notif._id}`}
                      >
                        Détail
                      </Link>
                      <button
                        onClick={() => handleSubmit(notif._id)}
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Accepter
                      </button>
                      <button
                        onClick={() => handleDelete(notif._id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Refuser
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-center items-center mt-4 space-x-4">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full disabled:opacity-50 hover:bg-gray-800"
              >
                <FiChevronLeft size={20} />
              </button>

              <span className="mx-2 text-black">
                Page {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full disabled:opacity-50 hover:bg-gray-800"
              >
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotifList;
