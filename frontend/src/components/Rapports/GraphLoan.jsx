// components/Rapports/Graph.jsx
import React, { useEffect, useState } from "react";
import Top5 from "./Top5";
import Histogramme from "./Histogramme";
import Category from "./Category";
import { fetchLoans } from "../../utils/api/loans";
import { fetchBooks } from "../../utils/api/books";

export default function GraphLoan() {
  const [loans, setLoans] = useState([]);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const loansData = await fetchLoans();
        const booksData = await fetchBooks();
        setLoans(loansData);
        setBooks(booksData);
      } catch (error) {
        console.error("❌ Erreur lors du fetch:", error);
      }
    };

    fetchData();
  }, []);

  // 🔹 Compter emprunts par livre
  const borrowCount = books.map((book) => {
    const count = loans.filter((l) => {
      const loanBookId =
        typeof l.bookId === "object" ? l.bookId.$oid || l.bookId._id : l.bookId;
      return String(loanBookId) === String(book._id);
    }).length;

    return { title: book.title, category: book.category, count, coverImage: book.coverImage, author: book.author, _id: book._id };
  });

  // 🔹 Top 5
  const top5 = [...borrowCount]
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // 🔹 Répartition par catégorie
  const categoryData = loans.reduce((acc, loan) => {
    const loanBookId =
      typeof loan.bookId === "object" ? loan.bookId.$oid || loan.bookId._id : loan.bookId;
    const book = books.find((b) => String(b._id) === String(loanBookId));
    if (book) {
      acc[book.category] = (acc[book.category] || 0) + 1;
    }
    return acc;
  }, {});

  const categoryChart = Object.keys(categoryData).map((c) => ({
    name: c,
    value: categoryData[c],
  }));

  return (
    <div className="p-6 space-y-8 w-full">
      {/* Top 5 en haut (pleine largeur) */}
      <Top5 top5={top5} />

      {/* Histogramme + Category en 2 colonnes */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> */}
      <div className="flex flex-col w-full">
        <div className="flex-1">
          <Histogramme borrowCount={borrowCount} />
        </div>
        <div className="flex-1">
          <Category categoryChart={categoryChart} />
        </div>
      </div>
    </div>
  );
}
