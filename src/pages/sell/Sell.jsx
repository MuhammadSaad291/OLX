import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { categories } from "../../constant/constant";

export default function Sell() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      
      {/* 🔹 HEADER */}
      <div className="flex items-center gap-4 px-6 py-4 border-b">
        
        {/* BACK → HOME */}
        <FaArrowLeft
          className="text-xl cursor-pointer"
          onClick={() => navigate("/")}
        />

        <h1
          className="text-2xl font-bold text-[#002f34] cursor-pointer"
          onClick={() => navigate("/")}
        >
          Post Your Ad
        </h1>
      </div>

      {/* 🔹 CONTENT */}
      <div className="px-8 py-6">
        <h2 className="text-xl font-semibold text-[#002f34] mb-6">
          Choose a Category
        </h2>

        {/* 🔹 CATEGORY GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-gray-100 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-20 h-20 object-contain mb-4"
              />
              <p className="text-sm font-semibold text-[#002f34] text-center">
                {cat.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
