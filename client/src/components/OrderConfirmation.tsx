import { Check, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CoffeeShop } from "@shared/schema";

interface OrderConfirmationProps {
  orderNumber: number;
  shop: CoffeeShop;
  pickupTime: string;
  status: "pending" | "preparing" | "ready";
  onArrived: () => void;
  t: (key: string) => string;
}

export default function OrderConfirmation({
  orderNumber,
  shop,
  pickupTime,
  status,
  onArrived,
  t,
}: OrderConfirmationProps) {
  const statuses = [
    { key: "pending", label: t("order.statusAccepted") ?? "Принят", active: true },
    { key: "preparing", label: t("order.statusPreparing") ?? "Готовится", active: status !== "pending" },
    { key: "ready", label: t("order.statusReady") ?? "Готов к выдаче", active: status === "ready" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-2xl mx-auto" data-testid="order-confirmation">
      <div className="text-center space-y-2">
        <div className="text-muted-foreground">{t("coffee.order_number")}</div>
        <h1 className="text-4xl font-bold" data-testid="text-order-number">
          #{orderNumber}
        </h1>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">{t("coffee.pickup_time")}</div>
            <div className="text-lg font-semibold" data-testid="text-pickup-time">
              {pickupTime === "asap"
                ? t("coffee.asap") ?? "Как можно скорее (15-25 мин)"
                : pickupTime}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="w-5 h-5 text-primary mt-1" />
          <div>
            <div className="text-sm text-muted-foreground">{t("coffee.address") ?? "Адрес кофейни"}</div>
            <div className="font-medium" data-testid="text-shop-address">
              {shop.name}
            </div>
            <div className="text-sm text-muted-foreground">{shop.address}</div>
          </div>
        </div>
      </Card>

      <div>
        <h3 className="font-semibold mb-4">{t("order.status") ?? "Статус заказа"}</h3>
        <div className="flex items-center justify-between">
          {statuses.map((s, index) => (
            <div key={s.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    s.active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                  data-testid={`status-${s.key}`}
                >
                  {s.active && <Check className="w-5 h-5" />}
                </div>
                <div
                  className={`text-xs mt-2 text-center ${
                    s.active ? "font-medium" : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </div>
              </div>
              {index < statuses.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 ${
                    s.active && statuses[index + 1].active
                      ? "bg-primary"
                      : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-[150px] rounded-lg overflow-hidden border">
        <div className="w-full h-full bg-muted flex items-center justify-center">
          <MapPin className="w-8 h-8 text-primary" />
        </div>
      </div>

      <Button
        className="w-full"
        size="lg"
        onClick={onArrived}
        data-testid="button-arrived"
      >
        {t("order.imHere") ?? "Я уже здесь"}
      </Button>

      {status === "ready" && (
        <Badge
          variant="secondary"
          className="w-full justify-center py-2 bg-green-500/10 text-green-700"
        >
          <Check className="w-4 h-4 mr-2" />
          {t("order.orderReady") ?? "Ваш заказ готов!"}
        </Badge>
      )}
    </div>
  );
}
