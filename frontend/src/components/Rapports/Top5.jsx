// components/Top5.jsx
import React from "react";
import StatsCard from "./StatsCard";
import { Link } from "react-router-dom";

export default function Top5({ top5 = [] }) {
  if (top5.length === 0) {
    return (
      <StatsCard title="📚 Top 5 Livres les plus empruntés">
        <p>Pas encore d’emprunts</p>
      </StatsCard>
    );
  }

  return (
    <StatsCard title="Top 5 most loaned books">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {top5.map((book, i) => (
          <div
            key={i}
            className="bg-white overflow-hidden flex flex-col"
          >
            {book.coverImage && (
                <img
                  src={`http://localhost:5000${book.coverImage}`}
                  alt={book.title}
                  className="mx-auto mb-8 rounded max-h-96"
                />
              )}
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-semibold text-lg text-black mb-1">{book.title}</h3>
              <p className="text-gray-600 text-sm mb-1">Auteur : {book.author || "—"}</p>
              <p className="text-gray-500 text-xs mb-2">Catégorie : {book.category}</p>
              <Link
                to={`/admin/books/${book._id}`}
              >
                Détails
              </Link>
            </div>
          </div>
        ))}
      </div>
    </StatsCard>
  );
}
