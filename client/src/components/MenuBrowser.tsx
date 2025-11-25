import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ProductCard from "./ProductCard";
import type { Product } from "@shared/schema";
import { categories } from "@/data/mockData";

interface MenuBrowserProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function MenuBrowser({ products, onAddToCart }: MenuBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const filteredProducts = products.filter(
    (p) => p.category === selectedCategory
  );

  return (
    <div className="space-y-4" data-testid="menu-browser">
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="w-full justify-start overflow-x-auto">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              data-testid={`tab-${category}`}
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-4">
            <div className="grid grid-cols-2 gap-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => onAddToCart(product)}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
