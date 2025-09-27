import { fetchBooks } from "../../../utils/api/books";
import { useEffect, useState } from "react";
import HeaderAdmin from "../HeaderAdmin";
import BookDetail from "../../../components/BookDetail";


export default function BookDetailA() {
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

      {/* Main Content */}
      <div className="p-4 flex flex-col items-center w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Book Details
        </h2>

        {/* Book List */}
        <div className="w-full max-w-6xl -mt-20">
            <BookDetail />
        </div>
      </div>
    </div>

  );
}
