import CartView from "../CartView";
import { mockProducts } from "@/data/mockData";
import { useState } from "react";

export default function CartViewExample() {
  const [items, setItems] = useState([
    { product: mockProducts[0], quantity: 2 },
    { product: mockProducts[1], quantity: 1 },
  ]);

  return (
    <div className="p-8 bg-background max-w-2xl">
      <CartView
        items={items}
        onUpdateQuantity={(id, qty) => {
          setItems(
            items.map((item) =>
              item.product.id === id ? { ...item, quantity: qty } : item
            )
          );
        }}
        onRemove={(id) => {
          setItems(items.filter((item) => item.product.id !== id));
        }}
      />
    </div>
  );
}
