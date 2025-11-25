import { useState } from "react";
import { Plus, Edit, Trash2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockCoffeeShops } from "@/data/mockData";
import type { CoffeeShop } from "@shared/schema";

export default function ShopsManagement() {
  const [shops, setShops] = useState<CoffeeShop[]>(mockCoffeeShops);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingShop, setEditingShop] = useState<CoffeeShop | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    address: "",
    lat: "",
    lng: "",
    minPriceRub: "",
    workingHours: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating/updating shop:", formData);
    setIsDialogOpen(false);
    setFormData({
      name: "",
      brand: "",
      address: "",
      lat: "",
      lng: "",
      minPriceRub: "",
      workingHours: "",
    });
  };

  const handleEdit = (shop: CoffeeShop) => {
    setEditingShop(shop);
    setFormData({
      name: shop.name,
      brand: shop.brand,
      address: shop.address,
      lat: shop.lat.toString(),
      lng: shop.lng.toString(),
      minPriceRub: shop.minPriceRub.toString(),
      workingHours: shop.workingHours,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (shopId: string) => {
    if (confirm("Вы уверены, что хотите удалить эту кофейню?")) {
      setShops(shops.filter((s) => s.id !== shopId));
      console.log("Deleted shop:", shopId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Мои кофейни</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-shop">
              <Plus className="w-4 h-4 mr-2" />
              Добавить кофейню
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingShop ? "Редактировать кофейню" : "Новая кофейня"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Название *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Bon! Центр"
                    required
                    data-testid="input-shop-name"
                  />
                </div>
                <div>
                  <Label htmlFor="brand">Бренд *</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: e.target.value })
                    }
                    placeholder="Bon!"
                    required
                    data-testid="input-shop-brand"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Адрес *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Тверская улица, 12"
                  required
                  data-testid="input-shop-address"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="lat">Широта *</Label>
                  <Input
                    id="lat"
                    type="number"
                    step="any"
                    value={formData.lat}
                    onChange={(e) =>
                      setFormData({ ...formData, lat: e.target.value })
                    }
                    placeholder="55.7558"
                    required
                    data-testid="input-shop-lat"
                  />
                </div>
                <div>
                  <Label htmlFor="lng">Долгота *</Label>
                  <Input
                    id="lng"
                    type="number"
                    step="any"
                    value={formData.lng}
                    onChange={(e) =>
                      setFormData({ ...formData, lng: e.target.value })
                    }
                    placeholder="37.6173"
                    required
                    data-testid="input-shop-lng"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minPrice">Минимальная цена (₽) *</Label>
                  <Input
                    id="minPrice"
                    type="number"
                    value={formData.minPriceRub}
                    onChange={(e) =>
                      setFormData({ ...formData, minPriceRub: e.target.value })
                    }
                    placeholder="180"
                    required
                    data-testid="input-shop-price"
                  />
                </div>
                <div>
                  <Label htmlFor="hours">Часы работы *</Label>
                  <Input
                    id="hours"
                    value={formData.workingHours}
                    onChange={(e) =>
                      setFormData({ ...formData, workingHours: e.target.value })
                    }
                    placeholder="08:00-23:00"
                    required
                    data-testid="input-shop-hours"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  data-testid="button-cancel"
                >
                  Отмена
                </Button>
                <Button type="submit" data-testid="button-save-shop">
                  {editingShop ? "Сохранить" : "Создать"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {shops.map((shop) => (
          <Card key={shop.id} className="p-4" data-testid={`card-admin-shop-${shop.id}`}>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-lg">{shop.name}</h3>
                <p className="text-sm text-muted-foreground">{shop.brand}</p>
              </div>

              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">{shop.address}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Мин. цена:</span>
                <span className="font-medium text-primary">{shop.minPriceRub}₽</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Часы работы:</span>
                <span className="font-medium">{shop.workingHours}</span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(shop)}
                  data-testid="button-edit-shop"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Изменить
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(shop.id)}
                  data-testid="button-delete-shop"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
