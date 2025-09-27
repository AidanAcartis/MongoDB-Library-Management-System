// src/components/HeaderAdmin.jsx
import { Menu, LogIn, LogOut, Bell, HelpCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { fetchUnreadCount } from "../utils/api/notification";


export default function Header({ onLogin, onLogout, onHelp }) {
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

const handleLoginClick = async () => {
  navigate("/login");
}

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("Please log in");
      navigate("/login");
      return;
    }
    const userId = storedUser.id;
    fetchUnreadCount(userId).then(data => setUnread(data.unread));
  })

  return (
  <header className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex items-center justify-between z-50">
    {/* Burger + Menu */}
    <div className="relative inline-block group">
      {/* Button menu */}
      <button className="p-2 rounded hover:bg-gray-100">
        <Menu className="h-6 w-6 text-gray-700" />
      </button>

    </div>

    <div className="flex items-center gap-4">
      <button
        className="relative p-2 rounded hover:bg-gray-100"
      >
        <Bell className="h-6 w-6 text-gray-700" />
        {unread > 0 && (
          <span className="absolute top-0 right-0 h-5 w-5 flex items-center justify-center
                          text-white text-xs bg-red-500 rounded-full">
            {unread}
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
