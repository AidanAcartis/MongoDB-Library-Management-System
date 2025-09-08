import { Link } from "react-router-dom";
import { deleteBook } from "../utils/api";

function BookList({ books, onDeleted }) {
  const handleDelete = async (id) => {
    await deleteBook(id);
    onDeleted();
  };

  return (
    <div className="space-y-2">
        {books.map((book) => (
            <div
            key={book._id}
            className="p-4 mb-2 rounded shadow border border-gray-300 text-black flex justify-between items-center bg-white"
            >
            <div>
                <h2 className="font-bold">{book.title}</h2>
                <p>{book.author}</p>
                <Link
                className="text-blue-500 hover:text-blue-600"
                to={`/books/${book._id}`}
                >
                Details
                </Link>
            </div>
            <button
            className="bg-white text-black border border-gray-200 px-3 py-1 rounded hover:bg-gray-50 "
            onClick={() => handleDelete(book._id)}
            >
                Supprimer
            </button>

            </div>
        ))}
    </div>

  );
}

export default BookList;
