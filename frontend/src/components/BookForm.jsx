import { useState } from "react";
import { createBook, updateBook } from "../utils/api";

export default function BookForm({ book = {}, onSaved }) {
  const [title, setTitle] = useState(book.title || "");
  const [author, setAuthor] = useState(book.author || "");
  const [description, setDescription] = useState(book.description || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookData = { title, author, description };
    if (book._id) {
      await updateBook(book._id, bookData);
    } else {
      await createBook(bookData);
    }
    onSaved();
    setTitle(""); setAuthor(""); setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 p-4 border border-gray-300 rounded mb-4 bg-white">
        <input
            type="text"
            placeholder="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
            required
        />
        <input
            type="text"
            placeholder="Auteur"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        />
        <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        />
        <button type="submit" className="bg-blue-500 text-black px-4 py-2 rounded hover:bg-blue-600">
            {book._id ? "Modifier" : "Ajouter"}
        </button>
    </form>
  );
}
