import React, { useEffect, useState } from "react";
import StatsCard from "./StatsCard";

export default function Analyse() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const resLoans = await fetch("http://localhost:5000/api/loans");
      const loansData = await resLoans.json();
      setLoans(loansData);
    };
    fetchData();
  }, []);

  const now = new Date();

  // 🔹 Total
  const total = loans.length;

  // 🔹 Dans X jours
  const inDays = (x) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24);
      return diff <= x;
    }).length;

  // 🔹 Dans Y mois
  const inMonths = (y) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24 * 30);
      return diff <= y;
    }).length;

  // 🔹 Dans Z années
  const inYears = (z) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24 * 365);
      return diff <= z;
    }).length;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatsCard title="📖 Total emprunts" value={total} />
      <StatsCard title="⏳ Emprunts (30j)" value={inDays(30)} />
      <StatsCard title="📅 Emprunts (6 mois)" value={inMonths(6)} />
      <StatsCard title="📆 Emprunts (1 an)" value={inYears(1)} />
    </div>
  );
}
