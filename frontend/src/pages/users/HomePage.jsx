
import BookList from "./BookList";
import { fetchBooks } from "../../utils/api/books";
import { useEffect, useState } from "react";

export default function HomePage() {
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
        <h2 className="text-2xl font-bold mb-6 text-center text-black">All books</h2>

        {/* BookList remonté plus haut */}
        <div className="w-full max-w-6xl -mt-20">
            <BookList books={books} onDeleted={loadBooks} />
        </div>
    </div>

  );
}
