import { Link } from "react-router-dom";
import { deleteBook } from "../../utils/api/books";
import { useState } from "react";
import SearchBar from "../../components/SearchBar";
import { BiPlus } from "react-icons/bi";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { getImgUrl } from "../../utils/getImgUrl";

function BookManage({ books, onDeleted }) {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const handleDelete = async (id) => {
    await deleteBook(id);
    onDeleted();
  };

  // Filtrage
  const filteredBooks = books.filter((book) => {
    const matchCategory = categoryFilter ? book.category === categoryFilter : true;
    const matchAvailability =
      availabilityFilter !== ""
        ? String(book.available) === availabilityFilter
        : true;

    const matchSearch = search
      ? book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book._id.toLowerCase().includes(search.toLowerCase())
      : true;

    return matchCategory && matchAvailability && matchSearch;
  });

   // Pagination
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-screen px-4 mt-24">
          <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded ">
              <div className="rounded-t mb-0 px-4 py-3 border-0">
                  <div className="flex flex-wrap items-center justify-between w-full">
                      <div className="relative w-full px-4 max-w-full flex-grow flex-1">
                          <h3 className="font-semibold text-base text-black">All Books</h3>
                      </div>
                      <div className="flex-1 flex justify-start">
                          <SearchBar search={search} setSearch={setSearch} />
                      </div>
                       <div className="flex space-x-4">
                          {/* Filter by Category */}
                          <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="border rounded px-2 py-1 text-sm text-black"
                          >
                            <option value="">All Categories</option>
                            {[...new Set(books.map((b) => b.category))].map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>

                          {/* Filter by Availability */}
                          <select
                            value={availabilityFilter}
                            onChange={(e) => setAvailabilityFilter(e.target.value)}
                            className="border rounded px-2 py-1 text-sm text-black"
                          >
                            <option value="">All</option>
                            <option value="true">Available</option>
                            <option value="false">Unavailable</option>
                          </select>
                          <Link
                            to="/admin/books/add"
                            className="bg-white text-black font-bold px-4 py-2 rounded hover:bg-gray-200 flex items-center space-x-2"
                          >
                            <span>Add</span>
                            <BiPlus size={20} />
                          </Link>

                        </div>
                  </div>
              </div>

              <div className="block w-full overflow-x-auto">
                  <table className="items-center bg-transparent w-full border-collapse ">
                      <thead>
                          <tr>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  #
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Book Title
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Cover
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Author
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Category
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Dispo
                              </th>
                              <th className="px-6 bg-blueGray-50 text-black align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                  Actions
                              </th>
                          </tr>
                      </thead>

                      <tbody>
                        {paginatedBooks.map((book, index) => (
                          <tr key={book._id}>
                            <td className="border-t px-6 font-bold py-4 text-xs text-black">{book._id}</td>
                            <td className="border-t px-6 py-4 text-xs text-black">{book.title}</td>
                            <td className="border-t px-6 py-4 text-xs text-black">
                                <div>
                                    {book.coverImage && (
                                      <img
                                        src={getImgUrl(book.coverImage)}
                                        alt={book.title}
                                        className="w-16 h-20 object-cover rounded"
                                      />
                                    )}
                                    <span>{book.title}</span>
                                </div>
                            </td>
                            <td className="border-t px-6 py-4 text-xs text-black">{book.author}</td>
                            <td className="border-t px-6 py-4 text-xs text-black">{book.category}</td>
                            <td className="border-t px-6 py-4 text-xs text-black">{book.available ? "Yes" : "No"}</td>
                            <td className="border-t px-6 py-4 text-xs text-black space-x-4">
                              <Link className="text-blue-500 hover:text-blue-600" to={`/admin/books/${book._id}`}>
                                Details
                              </Link>
                              <button
                                className="inline-flex items-center justify-center font-medium bg-gray-300 hover:bg-gray-400 py-1 px-4 rounded-md text-white transition-colors border border-gray-400"
                                onClick={() => handleDelete(book._id)}
                              >
                                Delete
                              </button>
                              <Link
                                className="inline-flex items-center justify-center font-medium bg-gray-300 hover:bg-gray-400 py-1 px-4 rounded-md text-white transition-colors border border-gray-400"
                                to={`/admin/books/update/${book._id}`}
                              >
                                Update
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                  </table>
                  {/* Pagination */}
                  <div className="flex justify-center items-center mt-4 space-x-4">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((prev) => prev - 1)}
                      className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full disabled:opacity-50 hover:bg-gray-800"
                    >
                      <FiChevronLeft size={20} />
                    </button>

                    <span className="mx-2 text-black">Page {currentPage} / {totalPages}</span>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full disabled:opacity-50 hover:bg-gray-800"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>

              </div>
          </div>
      </div>
    </section>

  );
}

export default BookManage;
