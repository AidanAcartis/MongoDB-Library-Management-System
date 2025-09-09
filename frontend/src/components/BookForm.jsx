import { useState } from "react";
import { createBook, updateBook } from "../utils/api";

export default function BookForm({ book = {}, onSaved }) {
  const [title, setTitle] = useState(book.title || "");
  const [author, setAuthor] = useState(book.author || "");
  const [description, setDescription] = useState(book.description || "");
  const [category, setCategory] = useState(book.category || "");
  const [stock, setStock] = useState(book.stock || 1);
  const [available, setAvailable] = useState(book.available ?? true);
  const [publishedDate, setPublishedDate] = useState(
    book.publishedDate ? book.publishedDate.split("T")[0] : "" // si c'est une date ISO en DB
  );

  const handleSubmit = async (e) => {
  e.preventDefault();
  const bookData = { 
    title, 
    author, 
    description, 
    category,
    available: true,   // ou un input checkbox
    stock: Number(stock),         // ou un input number
    publishedDate: publishedDate || null,
  };

  if (book._id) {
    await updateBook(book._id, bookData);
  } else {
    await createBook(bookData);
  }

  onSaved();
  setTitle(""); 
  setAuthor(""); 
  setDescription(""); 
  setStock(1);
  setCategory("");
  setPublishedDate("");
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
        <input
          type="text"
          placeholder="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        />
        {/* Date de publication */}
        <input
          type="date"
          value={publishedDate}
          onChange={(e) => setPublishedDate(e.target.value)}
          className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        />
        <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        />
        <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(Number(e.target.value))}
        min="1"
        className="border border-gray-300 p-2 w-full rounded text-black placeholder-gray-400"
        required
      />
      <label className="flex items-center space-x-2 text-black">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
          className="h-4 w-4"
        />
        <span>Disponible</span>
      </label>
        <button type="submit" className="bg-blue-500 text-black px-4 py-2 rounded hover:bg-blue-600">
            {book._id ? "Modifier" : "Ajouter"}
        </button>
    </form>
  );
}
