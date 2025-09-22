// src/components/Header.jsx
import { Menu, LogIn, LogOut, Bell, HelpCircle } from "lucide-react";

export default function Header({ onLogin, onLogout, onNotif, onHelp }) {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md p-4 flex items-center justify-between z-50">
      {/* Burger menu à gauche */}
      <button className="p-2 rounded hover:bg-gray-100">
        <Menu className="h-6 w-6 text-gray-700" />
      </button>

      {/* Icônes à droite */}
      <div className="flex items-center gap-4">
        <button onClick={onNotif} className="p-2 rounded hover:bg-gray-100">
          <Bell className="h-6 w-6 text-gray-700" />
        </button>
        <button onClick={onHelp} className="p-2 rounded hover:bg-gray-100">
          <HelpCircle className="h-6 w-6 text-gray-700" />
        </button>
        <button onClick={onLogin} className="p-2 rounded hover:bg-gray-100">
          <LogIn className="h-6 w-6 text-gray-700" />
        </button>
        <button onClick={onLogout} className="p-2 rounded hover:bg-gray-100">
          <LogOut className="h-6 w-6 text-gray-700" />
        </button>
      </div>
    </header>
  );
}
