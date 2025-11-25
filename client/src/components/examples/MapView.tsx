import MapView from "../MapView";
import { mockCoffeeShops } from "@/data/mockData";

export default function MapViewExample() {
  return (
    <div className="h-screen w-screen">
      <MapView
        shops={mockCoffeeShops}
        onMarkerClick={(shop) => console.log("Clicked:", shop.name)}
      />
    </div>
  );
}
