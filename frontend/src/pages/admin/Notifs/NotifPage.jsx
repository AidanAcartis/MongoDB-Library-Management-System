// src/pages/users/NotifsPage.jsx
import { useEffect, useState } from "react";
import { fetchNotifs, updateNotif, deleteNotif } from "../../../utils/api/notifs";
import NotifList from "./NotifList";

export default function NotifPage() {
  const [notifs, setNotifs] = useState([]);

  const loadNotifs = async () => {
    try {
      const data = await fetchNotifs();
      setNotifs(Array.isArray(data) ? data : []); // 
    } catch (err) {
      console.error("Erreur lors du fetch des notifs:", err);
      setNotifs([]); // in case of error => empty table
    }
  };

  useEffect(() => {
    loadNotifs();
  }, []);

  const handleAccept = async (id) => {
    try {
      await updateNotif(id, { confirmation: "accepted" });
      loadNotifs();
    } catch (err) {
      console.error("Accept Error:", err);
    }
  };

  const handleRefuse = async (id) => {
    try {
      await deleteNotif(id);
      loadNotifs();
    } catch (err) {
      console.error("Refuse Error:", err);
    }
  };

  return (
    <div>
      <NotifList
        notifs={notifs}
        onAccept={handleAccept}
        onRefuse={handleRefuse}
      />
    </div>
  );
}
