import React from "react";
import { BiSearch } from "react-icons/bi"; // utiliser react-icons pour la loupe

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full md:w-1/2"> {/* largeur étendue */}
      <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400">
        <BiSearch size={18} /> {/* icône de loupe */}
      </span>
      <input
        type="text"
        placeholder="Search by ID, title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border text-sm rounded pl-8 pr-2 py-1 w-full text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}
