import { Star, MapPin, Heart, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { CoffeeShop } from "@shared/schema";

interface CoffeeShopCardProps {
  shop: CoffeeShop;
  onCardClick: () => void;
  onMapClick: () => void;
}

export default function CoffeeShopCard({
  shop,
  onCardClick,
  onMapClick,
}: CoffeeShopCardProps) {
  const isOpen = true;

  return (
    <Card
      className="w-[280px] flex-shrink-0 overflow-hidden hover-elevate cursor-pointer"
      onClick={onCardClick}
      data-testid={`card-shop-${shop.id}`}
    >
      <div className="relative aspect-video">
        <img
          src={shop.photos[0]}
          alt={shop.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight" data-testid="text-shop-name">
            {shop.name}
          </h3>
          <Button
            size="icon"
            variant="ghost"
            className="flex-shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              console.log("Favorite:", shop.id);
            }}
            data-testid="button-favorite"
          >
            <Heart className="w-5 h-5" />
          </Button>
        </div>

        {shop.verified && (
          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
            ✓ Проверено
          </Badge>
        )}

        <div className="text-primary font-medium" data-testid="text-price">
          от {shop.minPriceRub}₽
        </div>

        <div className="flex items-center gap-1 text-sm">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{shop.rating}</span>
          <span className="text-muted-foreground">({shop.reviewsCount})</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{shop.workingHours}</span>
          <span className={isOpen ? "text-green-600" : "text-destructive"}>
            • {isOpen ? "открыто" : "закрыто"}
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>1.2 км • 4 мин пешком</span>
        </div>

        <Button
          variant="default"
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onMapClick();
          }}
          data-testid="button-map"
        >
          <MapPin className="w-4 h-4 mr-2" />
          Карта
        </Button>
      </div>
    </Card>
  );
}
