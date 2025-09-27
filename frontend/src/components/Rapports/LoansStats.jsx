// src/pages/admin/stats/LoansStats.jsx
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import { fetchLoans } from "../../utils/api/loans";
import { format, startOfWeek, startOfMonth, startOfYear } from "date-fns";

export default function LoansStats() {
  const [loans, setLoans] = useState([]);
  const [interval, setInterval] = useState("month"); // "day", "week", "month", "year"

  useEffect(() => {
    const loadLoans = async () => {
      const data = await fetchLoans();
      setLoans(data);
    };
    loadLoans();
  }, []);

  const totalLoans = loans.length;

  // Group loans based on interval
  const groupLoans = (data) => {
    const grouped = data.reduce((acc, l) => {
      const date = new Date(l.dateBorrowed);
      let key = "";

      switch (interval) {
        case "day":
          key = format(date, "yyyy-MM-dd");
          break;
        case "week":
          key = format(startOfWeek(date), "yyyy-MM-dd");
          break;
        case "month":
          key = format(date, "MMM yyyy");
          break;
        case "year":
          key = format(date, "yyyy");
          break;
        default:
          key = format(date, "MMM yyyy");
      }

      acc[key] = acc[key] || { period: key, count: 0 };
      acc[key].count += 1;
      return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => new Date(a.period) - new Date(b.period))
      .map((item) => ({
        ...item,
        percent: ((item.count / totalLoans) * 100).toFixed(1),
      }));
  };

  const groupLateLoans = (data) => {
    const grouped = data.reduce((acc, l) => {
      if (l.dateDue && l.dateReturned && new Date(l.dateReturned) > new Date(l.dateDue)) {
        const date = new Date(l.dateDue);
        let key = "";
        switch (interval) {
          case "day":
            key = format(date, "yyyy-MM-dd");
            break;
          case "week":
            key = format(startOfWeek(date), "yyyy-MM-dd");
            break;
          case "month":
            key = format(date, "MMM yyyy");
            break;
          case "year":
            key = format(date, "yyyy");
            break;
          default:
            key = format(date, "MMM yyyy");
        }
        acc[key] = acc[key] || { period: key, count: 0 };
        acc[key].count += 1;
      }
      return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => new Date(a.period) - new Date(b.period))
      .map((item) => ({
        ...item,
        percent: ((item.count / totalLoans) * 100).toFixed(1),
      }));
  };

  const loansData = groupLoans(loans);
  const lateLoansData = groupLateLoans(loans);

  const intervalText = {
    day: "daily",
    week: "weekly",
    month: "monthly",
    year: "yearly",
  };

  return (
    <div className="p-6 space-y-12 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Loans Statistics Dashboard
      </h2>

      {/* Interval Buttons */}
      <div className="flex gap-3 mb-6">
        {["day", "week", "month", "year"].map((intv) => (
          <button
            key={intv}
            className={`px-2 py-2 rounded ${
              interval === intv ? "bg-blue-400 text-white" : "bg-white border border-gray-300"
            }`}
            onClick={() => setInterval(intv)}
          >
            {intv.charAt(0).toUpperCase() + intv.slice(1)}
          </button>
        ))}
      </div>

      {/* Loans Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Loans ({intervalText[interval]})
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={loansData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis allowDecimals={false} />
            <Tooltip formatter={(v, n, props) => `${v} loans (${props.payload.percent}%)`} />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#00C49F" strokeWidth={3} dot>
              <LabelList dataKey="count" position="top" />
            </Line>
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
          This chart shows the {intervalText[interval]} number of loans. It helps track borrowing activity and identify peak periods.
        </p>
      </div>

      {/* Late Loans Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Late Loans ({intervalText[interval]})
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lateLoansData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis allowDecimals={false} />
            <Tooltip formatter={(v, n, props) => `${v} late loans (${props.payload.percent}%)`} />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#EF4444" strokeWidth={3} dot>
              <LabelList dataKey="count" position="top" />
            </Line>
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
          This chart shows the {intervalText[interval]} number of late loans. It allows monitoring overdue returns and borrower compliance.
        </p>
      </div>
    </div>
  );
}
