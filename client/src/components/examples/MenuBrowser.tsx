import MenuBrowser from "../MenuBrowser";
import { mockProducts } from "@/data/mockData";

export default function MenuBrowserExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <MenuBrowser
        products={mockProducts}
        onAddToCart={(product) => console.log("Added:", product.name)}
      />
    </div>
  );
}
