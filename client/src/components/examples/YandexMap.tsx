import YandexMap from "../YandexMap";
import { mockCoffeeShops } from "@/data/mockData";

export default function YandexMapExample() {
  return (
    <div className="h-screen w-screen">
      <YandexMap
        shops={mockCoffeeShops}
        onMarkerClick={(shop) => console.log("Clicked:", shop.name)}
      />
    </div>
  );
}
