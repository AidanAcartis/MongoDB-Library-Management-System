import { useState } from "react";
import { createBook, updateBook } from "../utils/api/books";
import { useNavigate } from "react-router-dom";

export default function BookForm({ book = {} }) {
  const navigate = useNavigate();

  const [imageFile, setImageFile] = useState(null);
  const [title, setTitle] = useState(book.title || "");
  const [author, setAuthor] = useState(book.author || "");
  const [description, setDescription] = useState(book.description || "");
  const [category, setCategory] = useState(book.category || "");
  const [stock, setStock] = useState(book.stock || 1);
  const [available, setAvailable] = useState(book.available ?? true);
  const [publishedDate, setPublishedDate] = useState(
    book.publishedDate ? book.publishedDate.split("T")[0] : ""
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("author", author);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("stock", stock);
      formData.append("available", available);
      formData.append("publishedDate", publishedDate || "");
      if (imageFile) {
        formData.append("coverImage", imageFile);
      }

      if (book._id) {
        await updateBook(book._id, formData);
      } else {
        await createBook(formData);
      }

      navigate("/"); // redirection après succès
    } catch (err) {
      console.error("Erreur lors de l'envoi :", err);
      alert("Impossible d'ajouter le livre. Vérifie la console.");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-full xl:w-8/12 mb-12 xl:mb-0 px-4 mx-auto mt-24 text-black">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
          <h2 className="text-2xl font-bold text-center mb-4">
            {book._id ? "Modifier le livre" : "Ajouter un livre"}
          </h2>

          <form 
            onSubmit={handleSubmit} 
            className="space-y-2 p-4 border border-gray-100 rounded bg-white"
          >
            <input 
              type="text" 
              placeholder="Titre" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              className="border border-black p-2 w-full rounded text-black" 
              required 
            />

            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="border border-black p-2 w-full rounded text-black" 
            />
            {imageFile && 
              <div 
                className="my-4"
              >
                <img 
                  src={URL.createObjectURL(imageFile)}
                  alt="aperçu" 
                  className="mb-4 max-h-64 rounded" 
                />
              </div>
            }

            <input 
              type="text" 
              placeholder="Auteur" 
              value={author} 
              onChange={(e) => setAuthor(e.target.value)} 
              className="border border-black p-2 w-full rounded text-black" 
            />

            <input 
              type="text" 
              placeholder="Catégorie" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              className="border border-black p-2 w-full rounded text-black" 
            />

            <input 
              type="date" 
              value={publishedDate} 
              onChange={(e) => setPublishedDate(e.target.value)} 
              className="border border-black p-2 w-full rounded text-black" 
            />

            <textarea 
              placeholder="Description" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              className="border border-black p-2 w-full rounded text-black" 
            />

            <input 
              type="number" 
              placeholder="Stock" 
              value={stock} 
              onChange={(e) => setStock(Number(e.target.value))} 
              min="1" 
              className="border border-black p-2 w-full rounded text-black" 
              required 
            />
            
            <label className="flex items-center space-x-2 text-black">
              <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} className="h-4 w-4" />
              <span>Disponible</span>
            </label>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">{book._id ? "Modifier" : "Ajouter"}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
