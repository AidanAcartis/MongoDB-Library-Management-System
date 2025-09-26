import React from "react";

export default function StatsCard({ title, value, children }) {
  return (
     <div className="bg-white p-4 w-full rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {value !== undefined ? (
        <p className="text-2xl font-bold text-blue-600">{value}</p>
      ) : (
        // On enveloppe le contenu pour qu'il ne soit jamais tronqué
        <div className="w-full overflow-visible">{children}</div>
      )}
    </div>
  );
}
