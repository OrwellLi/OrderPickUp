import ProductCard from "../ProductCard";
import { mockProducts } from "@/data/mockData";

export default function ProductCardExample() {
  return (
    <div className="p-8 bg-background grid grid-cols-2 gap-4 max-w-md">
      {mockProducts.slice(0, 2).map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={() => console.log("Added:", product.name)}
        />
      ))}
    </div>
  );
}
