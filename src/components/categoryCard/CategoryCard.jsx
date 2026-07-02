import React from "react";

const CategoryCard = ({ title, image, onClick }) => {
  return (
    <div
      onClick={onClick} // ✅ Attach click handler
      className="w-[140px] bg-white rounded-xl shadow-sm hover:shadow-md cursor-pointer transition p-4 flex flex-col items-center"
    >
      {/* Image */}
      <div className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-14 h-14 object-contain rounded-xl"
        />
      </div>

      {/* Title */}
      <p className="mt-3 text-sm font-semibold text-gray-800">
        {title}
      </p>
    </div>
  );
};

export default CategoryCard;
