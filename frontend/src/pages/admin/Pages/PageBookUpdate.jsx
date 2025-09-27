import { fetchBooks } from "../../../utils/api/books";
import { useEffect, useState } from "react";
import HeaderAdmin from "../HeaderAdmin";
import BookForm from "../../../components/BookForm";
import BookUpdateAdmin from "../BookUpdateAdmin";


export default function PageBookUpdate() {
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

        {/* Book List */}
        <div className="w-full max-w-6xl -mt-20">
            <BookUpdateAdmin />
        </div>
      </div>
    </div>

  );
}
