// components/NavBar.jsx
import { NavLink } from "react-router-dom";
import {
  BookOpen,
  Users,
  Repeat,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

export default function NavBar() {
  const links = [
    { to: "books", label: "Livres", icon: <BookOpen className="h-5 w-5" /> },
    { to: "users", label: "Usagers", icon: <Users className="h-5 w-5" /> },
    { to: "loans", label: "Emprunts & Retours", icon: <Repeat className="h-5 w-5" /> },
    { to: "trends", label: "Tendances", icon: <TrendingUp className="h-5 w-5" /> },
    { to: "alerts", label: "Alertes", icon: <AlertTriangle className="h-5 w-5" /> },
  ];

  return (
    <aside className="h-screen w-60 bg-white shadow-md flex flex-col py-6 px-4 fixed left-0 top-0">
      <h2 className="text-md font-bold text-black mt-20 mb-8 px-1">Rapports & Stats</h2>

      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-gray-200 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
