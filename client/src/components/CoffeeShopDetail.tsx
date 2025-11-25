import { ArrowLeft, Share2, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { CoffeeShop } from "@shared/schema";
import { useState } from "react";

interface CoffeeShopDetailProps {
  shop: CoffeeShop;
  onClose: () => void;
  onOrder: () => void;
}

export default function CoffeeShopDetail({
  shop,
  onClose,
  onOrder,
}: CoffeeShopDetailProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto" data-testid="detail-view">
      <div className="relative">
        <div className="relative h-[300px]">
          <img
            src={shop.photos[currentPhotoIndex]}
            alt={shop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-medium">
            {currentPhotoIndex + 1} / {shop.photos.length}
          </div>

          <div className="absolute top-4 left-4">
            <Button
              size="icon"
              variant="ghost"
              className="bg-background/90 backdrop-blur-sm"
              onClick={onClose}
              data-testid="button-back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <div className="flex items-start gap-2 mb-2">
              <h1 className="text-2xl font-bold flex-1" data-testid="text-detail-name">
                {shop.name}
              </h1>
              {shop.verified && (
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  ✓ Проверено
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <span data-testid="text-address">{shop.address}</span>
            </div>
          </div>

          <div className="relative h-[200px] rounded-lg overflow-hidden border">
            <div
              className="w-full h-full bg-muted flex items-center justify-center text-center"
              data-testid="map-embed"
            >
              <div className="space-y-2">
                <MapPin className="w-8 h-8 mx-auto text-primary" />
                <p className="text-sm text-muted-foreground">
                  Нажмите для взаимодействия
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Часы работы</span>
              <span className="font-medium">{shop.workingHours}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Рейтинг</span>
              <span className="font-medium">
                {shop.rating} ({shop.reviewsCount} отзывов)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Время приготовления</span>
              <span className="font-medium">~{shop.preparationTimeMin} мин</span>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => console.log("Share")}
            data-testid="button-share"
          >
            <Share2 className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => console.log("Favorite")}
            data-testid="button-favorite-detail"
          >
            <Heart className="w-5 h-5" />
          </Button>
          <Button
            className="flex-1"
            onClick={onOrder}
            data-testid="button-order"
          >
            Выбрать время и заказать
          </Button>
        </div>
      </div>
    </div>
  );
}
