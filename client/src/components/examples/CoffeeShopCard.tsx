import CoffeeShopCard from "../CoffeeShopCard";
import { mockCoffeeShops } from "@/data/mockData";

export default function CoffeeShopCardExample() {
  return (
    <div className="p-8 bg-background">
      <CoffeeShopCard
        shop={mockCoffeeShops[0]}
        onCardClick={() => console.log("Card clicked")}
        onMapClick={() => console.log("Map clicked")}
      />
    </div>
  );
}
