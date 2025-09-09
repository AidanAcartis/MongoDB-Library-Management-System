
import BookList from "./BookList";
import { fetchBooks } from "../utils/api";
import { useEffect, useState } from "react";
import BookForm from "../components/BookForm";

export default function Home() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const data = await fetchBooks();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="p-4">
        <h1 className="text-2xl font-bold mb-4 text-black">Library</h1>

        {/* <BookForm onSaved={loadBooks} /> */}

        <BookList books={books} onDeleted={loadBooks} />
    </div>

  );
}
