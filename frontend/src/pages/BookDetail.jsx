import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/books/${id}`)
      .then(res => res.json())
      .then(data => setBook(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!book) return <div className="text-grey-600 p-4">Loading...</div>;

  return (
    <div className="text-black p-4 rounded shadow">
      <h2 className="text-2xl font-bold">{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>Category:</strong> {book.category}</p>
      <p><strong>Published:</strong> {book.publishedDate ? new Date(book.publishedDate).toLocaleDateString() : 'N/A'}</p>
      <p><strong>Stock:</strong> {book.stock}</p>
      <p><strong>Available:</strong> {book.available ? 'Yes' : 'No'}</p>
    </div>
  );
}

export default BookDetail;
