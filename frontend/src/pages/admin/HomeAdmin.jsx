import { fetchBooks } from "../../utils/api/books";
import { useEffect, useState } from "react";
import BookForm from "../../components/BookForm";
import BookManage from "./BookManage";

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
    <div className="p-4 flex flex-col items-center">
        {/* Titre centré */}
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Library Management</h2>

        {/* BookList remonté plus haut */}
        <div className="w-full max-w-6xl -mt-20">
            <BookManage books={books} onDeleted={loadBooks} />
        </div>
    </div>

  );
}
