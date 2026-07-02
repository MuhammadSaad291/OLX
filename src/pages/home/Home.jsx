import { useState } from "react";

import Navbar from "../../components/navbar/Navbar";
import SearchBar from "../../components/searchBar/SearchBar";
import CategoryBar from "../../components/categoryBar/CategoryBar";
import Footer from "../../components/footer/Footer";
import CategoryCard from "../../components/categoryCard/CategoryCard";
import CategorySection from "../../components/productSection/ProductSection";

import { categories } from "../../constant/constant";
import {
  mobilePhones,
  cars,
  motorcycles,
  houses,
  electronics,
  plots,
} from "../../constant/constant";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(""); // ✅ New state

  const allData = {
    "MobilePhones": mobilePhones,
    Cars: cars,
    Motorcycles: motorcycles,
    Houses: houses,
    Electronics: electronics,
    Plots: plots,
  };

  const filterProducts = (products) => {
    if (!search.trim()) return products;

    return products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  };

  // Determine if no results exist
  const noResult =
    search.trim() &&
    Object.values(allData).every(
      (arr) => filterProducts(arr).length === 0
    );

  return (
    <>
      <Navbar />
      <SearchBar search={search} setSearch={setSearch} />
      <CategoryBar />

      {/* TOP CATEGORY ICONS */}
      <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-8 gap-4 p-4">
        {categories.map((item) => (
          <CategoryCard
            key={item.id}
            title={item.title}
            image={item.image}
            onClick={() => setSelectedCategory(item.title)} // ✅ Set selected category
          />
        ))}
        {/* Optional: Reset filter button */}
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory("")}
            className="col-span-full mt-2 py-1 px-3 bg-gray-200 rounded"
          >
            Show All
          </button>
        )}
      </div>

      {/* PRODUCTS */}
      <div className="p-4">
        {Object.entries(allData).map(([title, products]) => {
          // Only show selected category (if one is selected)
          if (selectedCategory && title !== selectedCategory) return null;

          const filtered = filterProducts(products);
          if (filtered.length === 0) return null;

          return (
            <CategorySection
              key={title}
              title={title}
              products={filtered}
            />
          );
        })}

        {noResult && (
          <p className="text-center text-gray-500 mt-10">
            No results found
          </p>
        )}
      </div>

      <Footer />
    </>
  );
}
