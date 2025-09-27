// src/components/HeaderAdmin.jsx
import { useEffect, useState } from "react";
import { Menu, LogIn, LogOut, Bell, HelpCircle, Repeat } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchNotifs, markNotifsAsSeen } from "../../utils/api/notifs";
import { LayoutDashboard, BarChart3 } from "lucide-react";

export default function HeaderAdmin({ onLogin, onLogout, onHelp }) {
  const [notifCount, setNotifCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadNotifs = async () => {
      try {
        const data = await fetchNotifs();
        // Count only unseen notifications
        const unseen = data.filter((n) => n.confirmation === "unseen");
        setNotifCount(unseen.length);
      } catch (err) {
        console.error("Error fetch notifications:", err);
      }
    };

    loadNotifs();
  }, []);

  const handleNotifClick = async () => {
  try {
    await markNotifsAsSeen();
    setNotifCount(0);
  } catch (err) {
    console.error(err);
  } finally {
    navigate("/admin/notifs");
  }
};

const handleLoginClick = async () => {
  navigate("/login");
}

  return (
  <header className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex items-center justify-between z-50">
    {/* Burger + Menu */}
    <div className="relative inline-block group">
      {/* Bouton menu */}
      <button className="p-2 rounded hover:bg-gray-100">
        <Menu className="h-6 w-6 text-gray-700" />
      </button>

      <nav className="absolute left-0 mt-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-lg rounded p-2 z-10">
        <NavLink
          to="/admin/home"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 
            ${isActive ? "bg-blue-100 text-blue-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </NavLink>

        {/* Reports */}
        <NavLink
          to="/admin/reports"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 
            ${isActive ? "bg-blue-100 text-blue-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
          }
        >
          <BarChart3 className="w-5 h-5" />
          <span>Reports & Stats</span>
        </NavLink>

        {/* Loans */}
        <NavLink
          to="/admin/loans"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 
            ${isActive ? "bg-blue-100 text-blue-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
          }
        >
          <Repeat className="h-5 w-5" /> 
          <span>Loans</span>
        </NavLink>
      </nav>
    </div>

    <div className="flex items-center gap-4">
      <button
        onClick={handleNotifClick}
        className="relative p-2 rounded hover:bg-gray-100"
      >
        <Bell className="h-6 w-6 text-gray-700" />
        {notifCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {notifCount}
          </span>
        )}
      </button>

      <button onClick={onHelp} className="p-2 rounded hover:bg-gray-100">
        <HelpCircle className="h-6 w-6 text-gray-700" />
      </button>

      <button 
        onClick={handleLoginClick} 
        className="p-2 rounded hover:bg-gray-100"
      >
        <LogIn className="h-6 w-6 text-gray-700" />
      </button>

      <button onClick={onLogout} className="p-2 rounded hover:bg-gray-100">
        <LogOut className="h-6 w-6 text-gray-700" />
      </button>
    </div>
  </header>
  );
}
