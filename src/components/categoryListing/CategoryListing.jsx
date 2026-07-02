// import CategorySidebar from "../categorySidebar/CategorySidebar";
// import ProductCard from "../productCard/ProductCard";
// import { products } from "../../constant/products";

// export default function CategoryListing() {
//   return (
//     <div className="flex px-6 py-4 gap-6">

//       {/* LEFT SIDEBAR */}
//       <CategorySidebar />

//       {/* RIGHT CONTENT */}
//       <div className="flex-1">
//         <h1 className="text-2xl font-bold mb-4">
//           Mobile Phones in Pakistan
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {products.map((item) => (
//             <ProductCard key={item.id} product={item} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

export default function CategoryListing({ products }) {
  if (!products.length) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        No products found
      </div>
    );
  }

  return (
    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((item) => (
        <div
          key={item.id}
          className="border rounded-md p-3 hover:shadow-md transition"
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-40 w-full object-cover rounded"
          />
          <h4 className="font-semibold mt-2">{item.title}</h4>
          <p className="text-sm text-gray-600">{item.location}</p>
          <p className="font-bold mt-1">{item.price}</p>
        </div>
      ))}
    </div>
  );
}
