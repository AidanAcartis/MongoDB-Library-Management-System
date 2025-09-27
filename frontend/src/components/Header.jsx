// src/components/HeaderAdmin.jsx
import { Menu, LogIn, LogOut, Bell, HelpCircle } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";


export default function Header({ onLogin, onLogout, onHelp }) {
  const navigate = useNavigate();

const handleLoginClick = async () => {
  navigate("/login");
}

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
