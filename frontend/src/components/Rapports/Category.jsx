// components/Category.jsx
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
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

export default function Category({ categoryChart = [] }) {
  const total = categoryChart.reduce((sum, c) => sum + c.value, 0);

  return (
    <StatsCard title="Book Loans by Category">
        <h2 className="text-2xl font-semi-bold text-center mb-20 mt-2 text-black">Book Loans by Category</h2>
      <p className="text-sm text-gray-600 mb-6">
        This chart shows the distribution of book loans across different categories.
      </p>

      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={categoryChart}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={120}
            paddingAngle={3}
            dataKey="value"
            nameKey="name"
            label={({ name, value }) => `${name}: ${((value / total) * 100).toFixed(1)}%`}
          >
            {categoryChart.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value, name, props) => [`${value}`, "Loans"]} 
            labelFormatter={(label) => `Category: ${label}`} 
          />
          <Legend verticalAlign="top" height={36} />
        </PieChart>
      </ResponsiveContainer>

      {/* Stats & Interpretation */}
      <div className="mt-4 text-sm text-gray-700 space-y-1">
        <p>Total loans: <strong>{total}</strong></p>
        {categoryChart.map((c, i) => (
          <p key={i}>
            {c.name}: <strong>{c.value}</strong> ({((c.value / total) * 100).toFixed(1)}%)
          </p>
        ))}
        <p className="mt-2 italic text-gray-500">
          Interpretation: Categories with higher percentages indicate popular genres among readers. 
          Consider acquiring more books in these categories to meet demand.
        </p>
      </div>
    </StatsCard>
  );
}
