import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  if (!product) return null;

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="w-full bg-white border rounded-md overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer"
    >
      {/* IMAGE */}
      <div className="h-48 bg-gray-100 overflow-hidden">
        <img
          src={
            product.image ||
            "https://via.placeholder.com/500x350?text=No+Image"
          }
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>

      {/* CONTENT */}
      <div className="p-3">
        <div className="flex justify-between items-start">
          <h2 className="text-lg font-bold">{product.price}</h2>
          <FaHeart className="text-gray-400 hover:text-red-500" />
        </div>

        <p className="text-sm mt-1">{product.title}</p>
        <p className="text-xs text-gray-500 mt-2">{product.details}</p>

        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>{product.location}</span>
          <span>{product.time}</span>
        </div>
      </div>
    </div>
  );
}
