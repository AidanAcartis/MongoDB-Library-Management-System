import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import StatsCard from "./StatsCard";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#915EFF",
  "#FF4C61",
];

export default function Dashboard() {
  const [loans, setLoans] = useState([]);
  const [books, setBooks] = useState([]); // récupérer titres & catégories

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resLoans = await fetch("http://localhost:5000/api/loans");
        const loansData = await resLoans.json();
        console.log("📥 Loans récupérés:", loansData);

        const resBooks = await fetch("http://localhost:5000/api/books");
        const booksData = await resBooks.json();
        console.log("📥 Books récupérés:", booksData);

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
    // Si l.bookId est un objet (MongoDB ObjectId), récupérer sa valeur
    const loanBookId = typeof l.bookId === "object" ? l.bookId.$oid || l.bookId._id : l.bookId;
    return String(loanBookId) === String(book._id);
  }).length;

  return { title: book.title, category: book.category, count };
});

  console.log("📊 borrowCount (emprunts par livre):", borrowCount);

  // 🔹 Top 5 livres les plus empruntés
  const top5 = [...borrowCount]
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // 🔹 Répartition par catégorie (basée sur emprunts réels)
const categoryData = loans.reduce((acc, loan) => {
  const loanBookId = typeof loan.bookId === "object" ? loan.bookId.$oid || loan.bookId._id : loan.bookId;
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
  console.log("🏆 Top 5:", top5);
  console.log("📂 categoryChart (emprunts par catégorie):", categoryChart);

  return (
    <div className="p-6 space-y-8">
      {/* Top 5 */}
      <StatsCard title="📚 Top 5 Livres les plus empruntés">
      {top5.length === 0 ? (
        <p>Pas encore d’emprunts</p>
      ) : (
        <ul className="list-disc pl-5 text-black">
          {top5.map((b, i) => (
            <li key={i}>
              {b.title} — {b.count} emprunts
            </li>
          ))}
        </ul>
      )}
    </StatsCard>

      {/* Histogramme global */}
      <StatsCard title="📊 Histogramme des emprunts par livre">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={borrowCount}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#0088FE" />
          </BarChart>
        </ResponsiveContainer>
      </StatsCard>

      {/* Répartition par catégorie */}
      <StatsCard title="🍩 Répartition par catégorie">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryChart}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={3}
              dataKey="value"
            >
              {categoryChart.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </StatsCard>
    </div>
  );
}
