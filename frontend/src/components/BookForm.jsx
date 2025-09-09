import { useState } from "react";
import { createBook, updateBook } from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function BookForm({ book = {}, onSaved }) {
  const navigate = useNavigate();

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
  navigate("/books");
};


  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-full xl:w-8/12 mb-12 xl:mb-0 px-4 mx-auto mt-24 text-black">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
          <h2 className="text-2xl font-bold text-center mb-4">Add Book</h2>
          <form
            onSubmit={handleSubmit}
            className="space-y-2 p-4 border border-gray-100 rounded bg-white"
          >
            <input
              type="text"
              placeholder="Titre"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
              required
            />
            <input
              type="text"
              placeholder="Auteur"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
            />
            <input
              type="text"
              placeholder="Catégorie"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
            />
            <input
              type="date"
              value={publishedDate}
              onChange={(e) => setPublishedDate(e.target.value)}
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
            />
            <input
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              min="1"
              className="border border-black p-2 w-full rounded text-black placeholder-gray-400"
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
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              {book._id ? "Modifier" : "Ajouter"}
            </button>
          </form>

        </div>
      </div>
    </section>

  );
}
