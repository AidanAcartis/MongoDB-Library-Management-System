import { fetchBooks } from "../../../utils/api/books";
import { useEffect, useState } from "react";
import HeaderAdmin from "../HeaderAdmin";
import NavBar from "../../../components/Rapports/NavBar";
import { Outlet } from "react-router-dom";

export default function Dashboard() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const data = await fetchBooks();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Header */}
      <HeaderAdmin
        className="h-6"
        onLogin={() => console.log("Login clicked")}
        onLogout={() => console.log("Logout clicked")}
        onNotif={() => console.log("Notifications clicked")}
        onHelp={() => console.log("Help clicked")}
      />

      {/* NavBar */}
      <NavBar />

      {/* Main content */}
      <div className="p-4 flex flex-col items-center w-full mt-4">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Reports and Stats
        </h2>

        {/* <div className="w-full max-w-6xl flex justify-center ml-100">
          <GraphLoan className="w-full" /> {/* Si Graph accepte className 
        </div> 
        */}
        <main className="p-4 w-full max-w-6xl ml-90">
          <Outlet /> {/* ⚡ Ici les pages enfants vont s'afficher */}
        </main>
      </div>
    </div>
  );
}
