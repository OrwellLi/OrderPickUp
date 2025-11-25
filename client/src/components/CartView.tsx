import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Product } from "@shared/schema";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartView({
  items,
  onUpdateQuantity,
  onRemove,
}: CartViewProps) {
  const total = items.reduce(
    (sum, item) => sum + item.product.priceRub * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground" data-testid="cart-empty">
        Корзина пуста
      </div>
    );
  }

  return (
    <div className="space-y-3" data-testid="cart-view">
      {items.map((item) => (
        <Card key={item.product.id} className="p-3" data-testid={`cart-item-${item.product.id}`}>
          <div className="flex gap-3">
            <img
              src={item.product.photo}
              alt={item.product.name}
              className="w-20 h-20 object-cover rounded-lg"
            />

            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium" data-testid="text-cart-item-name">
                    {item.product.name}
                  </h4>
                  {item.product.size && (
                    <p className="text-xs text-muted-foreground">
                      {item.product.size}
                    </p>
                  )}
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  onClick={() => onRemove(item.product.id)}
                  data-testid="button-remove-item"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() =>
                      onUpdateQuantity(item.product.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    data-testid="button-decrease"
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="font-medium w-8 text-center" data-testid="text-quantity">
                    {item.quantity}
                  </span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    onClick={() =>
                      onUpdateQuantity(item.product.id, item.quantity + 1)
                    }
                    data-testid="button-increase"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>

                <div className="font-semibold text-primary" data-testid="text-item-total">
                  {(item.product.priceRub * item.quantity).toLocaleString()}₽
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}

      <div className="pt-4 border-t">
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Итого:</span>
          <span className="text-primary" data-testid="text-total">
            {total.toLocaleString()}₽
          </span>
        </div>
      </div>
    </div>
  );
}
