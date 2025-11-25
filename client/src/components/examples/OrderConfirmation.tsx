import OrderConfirmation from "../OrderConfirmation";
import { mockCoffeeShops } from "@/data/mockData";

export default function OrderConfirmationExample() {
  return (
    <div className="bg-background min-h-screen py-8">
      <OrderConfirmation
        orderNumber={2847}
        shop={mockCoffeeShops[0]}
        pickupTime="11:45"
        status="preparing"
        onArrived={() => console.log("Customer arrived")}
      />
    </div>
  );
}
