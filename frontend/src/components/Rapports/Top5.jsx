// components/Top5.jsx
import React from "react";
import StatsCard from "./StatsCard";
import { Link } from "react-router-dom";
import { getImgUrl } from "../../utils/getImgUrl";

export default function Top5({ top5 = [] }) {
  if (top5.length === 0) {
    return (
      <StatsCard title="Top 5 Most Borrowed Book">
        <p>No loans yet</p>
      </StatsCard>
    );
  }

  return (
    <StatsCard title="Top 5 most loaned books">
        <h2 className="text-2xl font-semi-bold text-center mb-20 mt-2 text-black">Top 5 most loaned books</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {top5.map((book, i) => (
          <div
            key={i}
            className="bg-white overflow-hidden flex flex-col"
          >
            {book.coverImage && (
                <img
                  src={getImgUrl(book.coverImage)}
                  alt={book.title}
                  className="ml-20 mb-6 rounded w-26 h-28 object-contain"
                />
              )}
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-semibold text-lg text-black mb-1">{book.title}</h3>
              <p className="text-gray-600 text-sm mb-1">Author : {book.author || "—"}</p>
              <p className="text-gray-500 text-xs mb-2">Category : {book.category}</p>
              <Link
                to={`/admin/books/${book._id}`}
              >
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </StatsCard>
  );
}
