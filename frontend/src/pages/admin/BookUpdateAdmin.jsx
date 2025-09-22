import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getBook, updateBook } from "../../utils/api/books";

function BookUpdateAdmin() {
  const { id } = useParams();
  const [imageFile, setImageFile] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    available: true,
    stock: 0,
    coverImage: "",
    publishedDate: "",
  });

  useEffect(() => {
    if (id) {
      getBook(id).then((book) => {
        setFormData({
          title: book.title || "",
          author: book.author || "",
          description: book.description || "",
          category: book.category || "",
          available: book.available ?? true,
          stock: book.stock ?? 0,
          coverImage: book.coverImage || "",
          // ✅ convertir en format YYYY-MM-DD si c’est une vraie date
          publishedDate: book.publishedDate
            ? new Date(book.publishedDate).toISOString().split("T")[0]
            : "",
        });
        setLoading(false);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append("title", formData.title);
  data.append("author", formData.author);
  data.append("description", formData.description);
  data.append("category", formData.category);
  data.append("available", formData.available);
  data.append("stock", formData.stock);
  data.append("publishedDate", formData.publishedDate);

  if (imageFile) {
    data.append("coverImage", imageFile);
  }

  try {
    await updateBook(id, data);
    navigate("/"); // retour à la liste après update
  } catch (err) {
    console.error("Erreur lors de la mise à jour:", err);
  }
};


  if (loading) {
    return <p className="text-center text-gray-600 mt-10">Loading book data...</p>;
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-blueGray-50">
      <div className="w-full max-w-3xl p-6 ml-50">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 text-black"
          >
            <h2 className="text-2xl font-bold text-center mb-4">Update Book</h2>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full border px-3 py-2 rounded"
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
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author"
              className="w-full border px-3 py-2 rounded"
            />

            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Category"
              className="w-full border px-3 py-2 rounded"
              required
            />

            {/* ✅ champ date corrigé */}
            <input
              type="date"
              name="publishedDate"
              value={formData.publishedDate}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full border px-3 py-2 rounded"
              required
            />

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Stock"
              className="w-full border px-3 py-2 rounded"
              required
            />

            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
              />
              <span>Available</span>
            </label>

            <button
              type="submit"
              className="w-full bg-blue-500 py-2 rounded hover:bg-blue-600 transition text-black"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookUpdateAdmin;
