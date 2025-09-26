import React from "react";

export default function StatsCard({ title, value, children }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {value !== undefined ? (
        <p className="text-2xl font-bold text-blue-600">{value}</p>
      ) : (
        children
      )}
    </div>
  );
}
