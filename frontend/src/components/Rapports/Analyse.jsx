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

  // Total
  const total = loans.length;

  // In X day
  const inDays = (x) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24);
      return diff <= x;
    }).length;

  // In Y months
  const inMonths = (y) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24 * 30);
      return diff <= y;
    }).length;

  // In Z year
  const inYears = (z) =>
    loans.filter((l) => {
      const diff = (now - new Date(l.dateBorrowed)) / (1000 * 3600 * 24 * 365);
      return diff <= z;
    }).length;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatsCard title=" Total loans" value={total} />
      <StatsCard title=" Loans (30j)" value={inDays(30)} />
      <StatsCard title=" Loans (6 mois)" value={inMonths(6)} />
      <StatsCard title=" Loans (1 an)" value={inYears(1)} />
    </div>
  );
}
