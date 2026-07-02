import React from "react";
import { useParams } from "react-router-dom";

import {
  mobilePhones,
  cars,
  motorcycles,
  houses,
  electronics,
  plots,
} from "../../constant/constant";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import SearchBar from "../../components/searchBar/SearchBar";
import CategoryBar from "../../components/categoryBar/CategoryBar";

export default function ProductDetail() {
  const { id } = useParams();

  const allCollections = {
    mobilePhones,
    cars,
    motorcycles,
    houses,
    electronics,
    plots,
  };

  let product = null;

  Object.values(allCollections).forEach((array) => {
    if (!product) {
      product = array.find((item) => item.id === Number(id));
    }
  });

  if (!product) {
    return <p className="p-4">Product not found</p>;
  }

  return (
    <>
    <div>
      <Navbar/>
      <SearchBar/>
      <CategoryBar/>
    </div>
    <div className="p-6 max-w-3xl mx-auto bg-white border rounded-md shadow-md">
      <p className="text-sm text-gray-500 mb-1">{product.category}</p>

      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="text-xl font-semibold mt-2">{product.price}</p>

      <div className="mt-4 h-64 w-full overflow-hidden rounded-md">
        <img
          src={product.image}
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>

      <p className="mt-4 text-gray-700">{product.details}</p>
      <p className="text-gray-500 mt-1">{product.location}</p>
      <p className="text-gray-400">{product.time}</p>
    </div>
    <div>
      <Footer/>
    </div>
    </>
  );
}
