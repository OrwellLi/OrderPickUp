import CoffeeShopCarousel from "../CoffeeShopCarousel";
import { mockCoffeeShops } from "@/data/mockData";

export default function CoffeeShopCarouselExample() {
  return (
    <div className="bg-background p-4">
      <CoffeeShopCarousel
        shops={mockCoffeeShops}
        onShopClick={(shop) => console.log("Selected:", shop.name)}
      />
    </div>
  );
}
