import { fetchBooks } from "../../utils/api/books";
import { useEffect, useState } from "react";
import BookManage from "./BookManage";
import HeaderAdmin from "./HeaderAdmin";

export default function HomeAdmin() {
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
      <HeaderAdmin
        onLogin={() => console.log("Login clicked")}
        onLogout={() => console.log("Logout clicked")}
        onNotif={() => console.log("Notifications clicked")}
        onHelp={() => console.log("Help clicked")}
      />

      {/* Contenu principal */}
      <div className="p-4 flex flex-col items-center w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Library Management
        </h2>

        {/* BookList remonté plus haut */}
        <div className="w-full max-w-6xl -mt-20">
            <BookManage books={books} onDeleted={loadBooks} />
        </div>
      </div>
    </div>

  );
}
