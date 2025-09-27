// src/pages/admin/stats/UsersStats.jsx
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import { fetchUsers } from "../../utils/api/users";

const COLORS = ["#4F46E5", "#22C55E"];

export default function UsersStats() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUsers();
      setUsers(data);
    };
    loadUsers();
  }, []);

  const totalUsers = users.length;

  // Users per month
  const usersByMonth = Object.values(
    users.reduce((acc, u) => {
      const month = new Date(u.createdAt).toLocaleString("default", { month: "short", year: "numeric" });
      acc[month] = acc[month] || { month, count: 0 };
      acc[month].count += 1;
      return acc;
    }, {})
  ).sort((a, b) => new Date(a.month) - new Date(b.month));

  const usersByMonthWithPercent = usersByMonth.map((item) => ({
    ...item,
    percent: ((item.count / totalUsers) * 100).toFixed(1),
  }));

  // Active vs inactive users
  const usersStatus = [
    { name: "Active", value: users.filter(u => u.isActive).length },
    { name: "Inactive", value: users.filter(u => !u.isActive).length },
  ].map(item => ({
    ...item,
    percent: ((item.value / totalUsers) * 100).toFixed(1),
  }));

  return (
    <div className="p-6 space-y-12 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Users Statistics Dashboard</h2>

      {/* Users per month */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Registrations per Month</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={usersByMonthWithPercent}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip formatter={(v, n, props) => `${v} users (${props.payload.percent}%)`} />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#4F46E5" strokeWidth={3} dot>
              <LabelList dataKey="count" position="top" />
            </Line>
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
          This chart shows the number of user registrations per month. It helps track user growth and identify peak registration periods. 📈
        </p>
      </div>

      {/* Active vs Inactive users */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Active vs Inactive Users</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={usersStatus}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              label={(entry) => `${entry.name} (${entry.percent}%)`}
            >
              {usersStatus.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v, n, props) => `${v} users (${props.payload.percent}%)`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <p className="mt-3 text-gray-600 text-sm">
          This pie chart shows the proportion of active vs inactive users. It helps understand user engagement and retention. 👥
        </p>
      </div>
    </div>
  );
}
