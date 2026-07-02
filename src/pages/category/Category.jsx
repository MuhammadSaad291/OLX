// import React from 'react'
// import Navbar from '../../components/navbar/Navbar'
// import Footer from '../../components/footer/Footer'
// import SearchBar from '../../components/searchBar/SearchBar'
// import CategoryBar from '../../components/categoryBar/CategoryBar'

// export default function Category() {
//   return (
//     <>
//     <div>
//       <Navbar/>
//       <SearchBar/>
//       <CategoryBar/>
//     </div>
    
//     <div>
//       <Footer/>
//     </div>
//     </>
//   )
// }

// import React from "react";
// import Navbar from "../../components/navbar/Navbar";
// import Footer from "../../components/footer/Footer";
// import SearchBar from "../../components/searchBar/SearchBar";
// import CategoryBar from "../../components/categoryBar/CategoryBar";
// import ProductCard from "../../components/productCard/ProductCard";
// import { products } from "../../constant/constant";

// export default function Category() {
//   return (
//     <>
//       {/* 🔹 TOP SECTION */}
//       <div>
//         <Navbar />
//         <SearchBar />
//         <CategoryBar />
//       </div>

//       {/* 🔹 PRODUCT LISTING */}
//       <div className="max-w-7xl mx-auto px-4 py-6">
//         {products && products.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//             {products.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         ) : (
//           <div className="text-center text-gray-500 py-10">
//             No products found
//           </div>
//         )}
//       </div>

//       {/* 🔹 FOOTER */}
//       <div>
//         <Footer />
//       </div>
//     </>
//   );
// }



// import React from "react";
// import Navbar from "../../components/navbar/Navbar";
// import Footer from "../../components/footer/Footer";
// import SearchBar from "../../components/searchBar/SearchBar";
// import CategoryBar from "../../components/categoryBar/CategoryBar";
// import ProductCard from "../../components/productCard/ProductCard";

// import {
//   cars,
//   electronics,
//   houses,
//   mobilePhones,
//   motorcycles,
//   plots,
// } from "../../constant/constant";

// export default function Category() {
//   // 🔹 merge all category products
//   const products = [
//     ...cars,
//     ...electronics,
//     ...houses,
//     ...mobilePhones,
//     ...motorcycles,
//     ...plots,
//   ];

//   return (
//     <>
//       <Navbar />
//       <SearchBar />
//       <CategoryBar />

//       {/* 🔹 PRODUCTS GRID */}
//       <div className="max-w-7xl mx-auto px-4 py-6">
//         {products.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//             {products.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         ) : (
//           <p className="text-center text-gray-500">No products found</p>
//         )}
//       </div>

//       <Footer />
//     </>
//   );
// }

import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import SearchBar from "../../components/searchBar/SearchBar";
import CategoryBar from "../../components/categoryBar/CategoryBar";
import ProductCard from "../../components/productCard/ProductCard";

import {
  cars,
  electronics,
  houses,
  mobilePhones,
  motorcycles,
  plots,
} from "../../constant/constant";

export default function Category() {
  const { category } = useParams(); // 🔹 get category from URL

  // 🔹 map categories with data
  const categoryMap = {
    mobilePhones,
    cars,
    electronics,
    houses,
    motorcycles,
    plots,
  };

  // 🔹 selected category products
  const products = category
    ? categoryMap[category] || []
    : [
        ...mobilePhones,
        ...cars,
        ...electronics,
        ...houses,
        ...motorcycles,
        ...plots,
      ];

  return (
    <>
      <Navbar />
      <SearchBar />
      <CategoryBar />

      {/* 🔹 PRODUCTS GRID */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-10">
            No products found in this category
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
