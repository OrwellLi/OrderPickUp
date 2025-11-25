import { useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { mockProducts, mockCoffeeShops } from "@/data/mockData";
import type { Product } from "@shared/schema";

export default function MenuManagement() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [selectedShop, setSelectedShop] = useState(mockCoffeeShops[0].id);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    nameEn: "",
    category: "Кофе",
    priceRub: "",
    size: "",
    popular: false,
  });

  const filteredProducts = products.filter((p) => p.shopId === selectedShop);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating/updating product:", formData);
    setIsDialogOpen(false);
    setFormData({
      name: "",
      nameEn: "",
      category: "Кофе",
      priceRub: "",
      size: "",
      popular: false,
    });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      nameEn: product.nameEn || "",
      category: product.category,
      priceRub: product.priceRub.toString(),
      size: product.size || "",
      popular: product.popular,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    if (confirm("Вы уверены, что хотите удалить этот товар?")) {
      setProducts(products.filter((p) => p.id !== productId));
      console.log("Deleted product:", productId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Управление меню</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Выберите кофейню для редактирования меню
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-product">
              <Plus className="w-4 h-4 mr-2" />
              Добавить товар
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? "Редактировать товар" : "Новый товар"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Название (рус) *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Капучино"
                  required
                  data-testid="input-product-name"
                />
              </div>

              <div>
                <Label htmlFor="nameEn">Название (eng)</Label>
                <Input
                  id="nameEn"
                  value={formData.nameEn}
                  onChange={(e) =>
                    setFormData({ ...formData, nameEn: e.target.value })
                  }
                  placeholder="Cappuccino"
                  data-testid="input-product-name-en"
                />
              </div>

              <div>
                <Label htmlFor="category">Категория *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger data-testid="select-product-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Кофе">Кофе</SelectItem>
                    <SelectItem value="Чай">Чай</SelectItem>
                    <SelectItem value="Холодные">Холодные напитки</SelectItem>
                    <SelectItem value="Десерты">Десерты</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Цена (₽) *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.priceRub}
                    onChange={(e) =>
                      setFormData({ ...formData, priceRub: e.target.value })
                    }
                    placeholder="250"
                    required
                    data-testid="input-product-price"
                  />
                </div>
                <div>
                  <Label htmlFor="size">Объём</Label>
                  <Input
                    id="size"
                    value={formData.size}
                    onChange={(e) =>
                      setFormData({ ...formData, size: e.target.value })
                    }
                    placeholder="300 мл"
                    data-testid="input-product-size"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="popular">Популярный товар</Label>
                <Switch
                  id="popular"
                  checked={formData.popular}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, popular: checked })
                  }
                  data-testid="switch-product-popular"
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  data-testid="button-cancel-product"
                >
                  Отмена
                </Button>
                <Button type="submit" data-testid="button-save-product">
                  {editingProduct ? "Сохранить" : "Создать"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <Label>Кофейня</Label>
        <Select value={selectedShop} onValueChange={setSelectedShop}>
          <SelectTrigger className="max-w-md" data-testid="select-shop">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {mockCoffeeShops.map((shop) => (
              <SelectItem key={shop.id} value={shop.id}>
                {shop.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden" data-testid={`card-admin-product-${product.id}`}>
            <div className="aspect-square relative">
              <img
                src={product.photo}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.popular && (
                <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-medium">
                  Хит
                </div>
              )}
            </div>
            <div className="p-3 space-y-2">
              <div>
                <h4 className="font-medium">{product.name}</h4>
                {product.nameEn && (
                  <p className="text-xs text-muted-foreground">{product.nameEn}</p>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{product.category}</span>
                {product.size && (
                  <span className="text-muted-foreground">{product.size}</span>
                )}
              </div>

              <div className="text-lg font-semibold text-primary">
                {product.priceRub}₽
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(product)}
                  data-testid="button-edit-product"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Изменить
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                  data-testid="button-delete-product"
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
