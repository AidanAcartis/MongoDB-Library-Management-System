import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getImgUrl } from '../../utils/getImgUrl';
import { getBook } from '../../utils/api/books';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
  const loadBook = async () => {
    try {
      const data = await getBook(id);
      setBook(data.book ? data.book : data);
    } catch (err) {
      console.error(err);
    }
  };
  loadBook();
}, [id]);

  if (!book) return <div className="text-grey-600 p-4">Loading...</div>;

  return (
      <div className="min-h-screen flex items-start justify-center bg-blueGray-50 px-4 pt-10">
        <div className="max-w-2xl w-full bg-white shadow-md p-8 rounded-lg ml-100">
          <h2 className="text-2xl font-bold text-center mb-4 text-black">{book.title}</h2>

          <div className="space-y-4">
            <div className="mb-6">
              {book.coverImage && (
                <img
                  src={`http://localhost:5000${book.coverImage}`}
                  alt={book.title}
                  className="mx-auto mb-8 rounded max-h-96"
                />
              )}
            </div>
            <div className="mb-5">
              <p className="text-gray-700 mb-2">
                <strong>Author:</strong> {book.author || 'admin'}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Published:</strong> {book.publishedDate ? new Date(book.publishedDate).toLocaleDateString() : 'N/A'}
              </p>
              <p className="text-gray-700 mb-4 capitalize">
                <strong>Category:</strong> {book?.category}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Description:</strong> {book.description}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Stock:</strong> {book.stock}
              </p>
              <p className="text-gray-700">
                <strong>Available:</strong> {book.available ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        </div>
      </div>

  );
}

export default BookDetail;
