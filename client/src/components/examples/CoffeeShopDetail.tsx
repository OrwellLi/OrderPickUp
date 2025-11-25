import CoffeeShopDetail from "../CoffeeShopDetail";
import { mockCoffeeShops } from "@/data/mockData";

export default function CoffeeShopDetailExample() {
  return (
    <CoffeeShopDetail
      shop={mockCoffeeShops[0]}
      onClose={() => console.log("Close")}
      onOrder={() => console.log("Order")}
    />
  );
}
