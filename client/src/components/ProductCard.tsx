import { Plus, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate"
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative aspect-square">
        <img
          src={product.photo}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.popular && (
          <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 rounded-md flex items-center gap-1 text-xs font-medium">
            <Flame className="w-3 h-3" />
            Хит
          </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        <h4 className="font-medium leading-tight" data-testid="text-product-name">
          {product.name}
        </h4>
        {product.size && (
          <p className="text-xs text-muted-foreground">{product.size}</p>
        )}
        <div className="flex items-center justify-between">
          <div className="text-primary font-semibold" data-testid="text-product-price">
            {product.priceRub}₽
          </div>
          <Button
            size="icon"
            className="rounded-full"
            onClick={onAdd}
            data-testid="button-add-product"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
