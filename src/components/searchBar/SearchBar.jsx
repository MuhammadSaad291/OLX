import React from "react";
import { FaSearch } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="px-6 py-4 flex items-center gap-3 bg-white border-b">

      {/* LOCATION */}
      <div className="flex items-center gap-2 border border-gray-400 rounded-md px-3 py-2 w-64">
        <IoLocationSharp />
        <select className="outline-none w-full">
          <option>Pakistan</option>
          <option>Karachi</option>
          <option>Lahore</option>
          <option>Islamabad</option>
        </select>
      </div>

      {/* SEARCH */}
      <div className="flex w-full border border-gray-400 rounded-md overflow-hidden">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Find Cars, Mobile Phones and more..."
          className="w-full px-4 py-2 outline-none"
        />

        <button className="bg-[#002f34] px-6 text-white flex items-center gap-2">
          <FaSearch />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}
