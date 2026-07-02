import ProductCard from "../productCard/ProductCard";

export default function CategorySection({ title, products }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="mb-10">
      {/* CATEGORY HEADING */}
      <h2 className="text-xl font-bold mb-4">{title}</h2>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
