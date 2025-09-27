// src/pages/admin/stats/BooksStats.jsx
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import { fetchBooks } from "../../utils/api/books";

const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function BooksStats() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const loadBooks = async () => {
      const data = await fetchBooks();
      setBooks(data);
    };
    loadBooks();
  }, []);

  // Total
  const totalBooks = books.length;

  // Books per category
  const booksByCategory = Object.values(
    books.reduce((acc, b) => {
      acc[b.category] = acc[b.category] || { name: b.category, value: 0 };
      acc[b.category].value += 1;
      return acc;
    }, {})
  ).map((item) => ({
    ...item,
    percent: ((item.value / totalBooks) * 100).toFixed(1),
  }));

  // Availability
  const availability = [
    {
      name: "Disponibles",
      value: books.filter((b) => b.available).length,
    },
    {
      name: "Indisponibles",
      value: books.filter((b) => !b.available).length,
    },
  ].map((item) => ({
    ...item,
    percent: ((item.value / totalBooks) * 100).toFixed(1),
  }));

  // Top Author
  const booksByAuthor = Object.values(
    books.reduce((acc, b) => {
      acc[b.author] = acc[b.author] || { name: b.author, value: 0 };
      acc[b.author].value += 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // New add per month
  const booksByMonth = Object.values(
    books.reduce((acc, b) => {
      const month = new Date(b.createdAt).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      acc[month] = acc[month] || { month, count: 0 };
      acc[month].count += 1;
      return acc;
    }, {})
  ).sort((a, b) => new Date(a.month) - new Date(b.month));

  return (
    <div className="p-6 space-y-12 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
         Book Statistics
      </h2>

      {/* Books per Category */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Distribution of books by category
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={booksByCategory}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              label={(entry) => `${entry.name} (${entry.percent}%)`}
            >
              {booksByCategory.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v, n, props) => `${v} (${props.payload.percent}%)`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
          This graph shows the distribution of books by genre. It helps identify
          which categories dominate and which are underrepresented in the catalog.
        </p>
      </div>

      {/* Availability*/}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Availability of books
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={availability}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              label={(entry) => `${entry.name} ${entry.percent}%`}
            >
              {availability.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v, n, props) => `${v} (${props.payload.percent}%)`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
              Here we see the proportion of books available and borrowed.
              This helps assess book turnover and service saturation.
        </p>
      </div>

      {/* Top Authors */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
              Most represented authors
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={booksByAuthor}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#4F46E5" radius={[6, 6, 0, 0]}>
              <LabelList dataKey="value" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
            This graph shows the most frequently read authors in the library.
            It highlights the dominant writers in the collection.
        </p>
      </div>

      {/* New additions per month */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
              New catalog additions per month
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={booksByMonth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#22C55E" strokeWidth={3} dot />
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
            This graph shows the monthly growth of book additions.
            It allows you to track the catalog's growth and identify periods
            of more or less active acquisitions.
        </p>
      </div>
    </div>
  );
}
