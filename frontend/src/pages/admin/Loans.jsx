// src/pages/admin/Loans.jsx
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { returnLoan, fetchLoans, deleteLoan } from "../../utils/api/loans";
import SearchBar from "../../components/SearchBar";
import { getImgUrl } from "../../utils/getImgUrl";

function Loans() {
  const [loans, setLoans] = useState([]);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const loadLoans = async () => {
    const data = await fetchLoans();
    setLoans(data);
  };

  useEffect(() => {
    loadLoans();
  }, []);

  const handleReturned = async (loanId, bookId) => {
    await returnLoan(loanId, bookId);
    await loadLoans();
  };

  // Filter
  const filteredLoans = loans.filter((loan) => {
    const loanDate = loan.dateBorrowed ? new Date(loan.dateBorrowed).toISOString().split("T")[0] : "";

    const matchSearch = search
      ? loan._id.toLowerCase().includes(search.toLowerCase()) ||
        loan.bookId?.title?.toLowerCase().includes(search.toLowerCase()) ||
        loan.userId?.name?.toLowerCase().includes(search.toLowerCase())
      : true;

    const matchDate = dateFilter ? loanDate === dateFilter : true;

    return matchSearch && matchDate;
  });

  // Pagination
  const totalPages = Math.ceil(filteredLoans.length / itemsPerPage);
  const paginatedLoans = filteredLoans.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="py-1 bg-blueGray-50">
      <div className="w-screen px-4">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
          <div className="rounded-t mb-0 px-4 py-3 border-0">
            <div className="flex flex-wrap items-center justify-between w-full">
              <div className="relative w-full px-4 max-w-full flex-grow flex-1">
                <h3 className="font-semibold text-base text-black">All Loans</h3>
              </div>
              <div className="flex items-center gap-4">
                <SearchBar search={search} setSearch={setSearch} />
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="border rounded px-2 py-1 text-sm text-black"
                />
              </div>
            </div>
          </div>

          <div className="block w-full overflow-x-auto">
            <table className="items-center bg-transparent w-full border-collapse">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Loan ID</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Book</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">User</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Borrowed</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Due</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Status</th>
                  <th className="px-6 py-3 text-xs uppercase font-semibold text-left text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedLoans.map((loan) => {
                  const dueDate = loan.dateDue ? new Date(loan.dateDue).toLocaleDateString() : "-";
                  const borrowedDate = loan.dateBorrowed ? new Date(loan.dateBorrowed).toLocaleDateString() : "-";
                  const isLate = loan.dateDue && new Date(loan.dateDue) < new Date() && loan.status === "borrowed";

                  return (
                    <tr key={loan._id}>
                      <td className="border-t px-6 py-4 text-xs text-black">{loan._id}</td>
                      <td className="border-t px-6 py-4 text-xs text-black flex items-center gap-2">
                        {loan.bookId?.coverImage && (
                          <img
                            src={getImgUrl(loan.bookId.coverImage)}
                            alt={loan.bookId.title}
                            className="w-12 h-16 object-cover rounded"
                          />
                        )}
                        <span>{loan.bookId?.title}</span>
                      </td>
                      <td className="border-t px-6 py-4 text-xs text-black">{loan.userId?.name}</td>
                      <td className="border-t px-6 py-4 text-xs text-black">{borrowedDate}</td>
                      <td className={`border-t px-6 py-4 text-xs ${isLate ? "text-red-600 font-bold" : "text-black"}`}>
                        {dueDate}
                      </td>
                      <td className="border-t px-6 py-4 text-xs text-black">{loan.status}</td>
                      <td className="border-t px-6 py-4 text-xs text-black space-x-4">
                        <button
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                          onClick={() => handleReturned(loan._id, loan.bookId?._id)}
                        >
                          Returned
                        </button>
                        <button
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                          onClick={() => alert(`Alert sent to ${loan.userId?.name}`)}
                        >
                          Alert User
                        </button>
                      </td>
                    </tr>
                  );
                })}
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

              <span className="mx-2 text-black">
                Page {currentPage} / {totalPages}
              </span>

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

export default Loans;
