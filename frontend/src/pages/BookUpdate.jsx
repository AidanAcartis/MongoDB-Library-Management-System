import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getBook, updateBook } from "../utils/api";

function BookUpdate() {
  const { id } = useParams();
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
    await updateBook(id, formData);
    navigate("/"); // retour à la liste après update
  };

  if (loading) {
    return <p className="text-center text-gray-600 mt-10">Loading book data...</p>;
  }

  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-full xl:w-8/12 mb-12 xl:mb-0 px-4 mx-auto mt-24">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
          <form
            onSubmit={handleSubmit}
            className="p-6 space-y-4 bg-white shadow-md rounded-lg max-w-lg mx-auto mt-10 text-black"
          >
            <h2 className="text-xl font-bold text-black">Update Book</h2>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full border px-3 py-2 rounded"
              required
            />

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
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookUpdate;
