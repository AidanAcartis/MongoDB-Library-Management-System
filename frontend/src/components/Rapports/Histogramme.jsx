// components/Histogramme.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import StatsCard from "./StatsCard";

export default function Histogramme({ borrowCount }) {
    const totalLoans = borrowCount.reduce((acc, b) => acc + b.count, 0);
  const maxLoanBook = borrowCount.reduce(
    (prev, curr) => (curr.count > prev.count ? curr : prev),
    { count: 0, title: "" }
  );
  const avgLoans = borrowCount.length ? (totalLoans / borrowCount.length).toFixed(2) : 0;

  return (
    <StatsCard title="Book Loans Histogram">
      <h2 className="text-2xl font-semi-bold text-center mb-20 mt-2 text-black">Book Loans Histogram</h2>
      <p className="text-sm text-gray-600 mb-6">
        This chart shows the number of times each book has been borrowed.
      </p>

      <ResponsiveContainer width="90%" height={400}>
        <BarChart
          data={borrowCount}
          margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="title" 
            tick={{ fontSize: 12 }}
            angle={-25} 
            textAnchor="end"
            interval={0}
            height={60}
            label={{ value: "Book Title", position: "bottom", offset: 20 }}
          />
          <YAxis 
            label={{ value: "Number of Loans", angle: -90, position: "insideLeft", offset: 10 }} 
          />
          <Tooltip 
            formatter={(value, name, props) => [`${value}`, "Loans"]}
            labelFormatter={(label) => `Book: ${label}`}
          />
          <Legend verticalAlign="top" height={36} />
          <Bar dataKey="count" fill="#0088FE" name="Number of Loans" />
        </BarChart>
      </ResponsiveContainer>
      {/* Calculated stats */}
      <div className="mb-4 text-sm text-gray-700 space-y-1 mt-20">
        <p>Total loans: <strong>{totalLoans}</strong></p>
        <p>Most borrowed book: <strong>{maxLoanBook.title || "—"}</strong> ({maxLoanBook.count} loans)</p>
        <p>Average loans per book: <strong>{avgLoans}</strong></p>
      </div>
    </StatsCard>
  );
}
