import CheckoutForm from "../CheckoutForm";

export default function CheckoutFormExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <CheckoutForm
        totalRub={530}
        selectedTime="11:45"
        onSubmit={(data) => console.log("Order submitted:", data)}
      />
    </div>
  );
}
