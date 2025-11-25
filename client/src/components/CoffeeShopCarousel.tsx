import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import CoffeeShopCard from "./CoffeeShopCard";
import type { CoffeeShop } from "@shared/schema";

interface CoffeeShopCarouselProps {
  shops: CoffeeShop[];
  onShopClick: (shop: CoffeeShop) => void;
}

export default function CoffeeShopCarousel({
  shops,
  onShopClick,
}: CoffeeShopCarouselProps) {
  return (
    <ScrollArea className="w-full" data-testid="shop-carousel">
      <div className="flex gap-3 px-5 pb-4">
        {shops.map((shop) => (
          <CoffeeShopCard
            key={shop.id}
            shop={shop}
            onCardClick={() => onShopClick(shop)}
            onMapClick={() => {
              onShopClick(shop);
              console.log("Show on map:", shop.name);
            }}
          />
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
