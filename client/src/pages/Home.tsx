import { useState } from "react";
import { X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import YandexMap from "@/components/YandexMap";
import CoffeeShopCarousel from "@/components/CoffeeShopCarousel";
import CoffeeShopDetail from "@/components/CoffeeShopDetail";
import TimeSlotPicker from "@/components/TimeSlotPicker";
import MenuBrowser from "@/components/MenuBrowser";
import CartView from "@/components/CartView";
import CheckoutForm from "@/components/CheckoutForm";
import OrderConfirmation from "@/components/OrderConfirmation";
import OwnerLoginModal from "@/components/OwnerLoginModal";
import { mockCoffeeShops, mockProducts } from "@/data/mockData";
import type { CoffeeShop, Product } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/languageContext";
import FiltersBar from "@/components/FiltersBar";

type View = "map" | "detail" | "menu" | "cart" | "checkout" | "confirmation";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("map");
  const [selectedShop, setSelectedShop] = useState<CoffeeShop | null>(null);
  const [selectedTime, setSelectedTime] = useState("asap");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderNumber] = useState(Math.floor(1000 + Math.random() * 9000));
  const [orderStatus, setOrderStatus] = useState<"pending" | "preparing" | "ready">("pending");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("Кофе");
  const [selectedBrand, setSelectedBrand] = useState("Все кофейни");

  // Filtering logic for shops (brand/category)
  const filteredShops = mockCoffeeShops.filter(
    (shop) =>
      (selectedBrand === "Все кофейни" || shop.brand === selectedBrand) &&
      (selectedCategory === "Кофе" || shop.categories?.includes(selectedCategory))
  );

  const toggleFavorite = (shopId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(shopId)) {
      newFavorites.delete(shopId);
    } else {
      newFavorites.add(shopId);
    }
    setFavorites(newFavorites);
  };

  const handleShopClick = (shop: CoffeeShop) => {
    setSelectedShop(shop);
    setCurrentView("detail");
  };

  const handleOrder = () => {
    setCurrentView("menu");
  };

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find((item) => item.product.id === product.id);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(cartItems.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    setCurrentView("checkout");
  };

  const handleSubmitOrder = () => {
    setCurrentView("confirmation");
    setTimeout(() => setOrderStatus("preparing"), 3000);
    setTimeout(() => setOrderStatus("ready"), 6000);
  };

  const totalRub = cartItems.reduce(
    (sum, item) => sum + item.product.priceRub * item.quantity,
    0
  );

  if (currentView === "confirmation" && selectedShop) {
    return (
      <OrderConfirmation
        orderNumber={orderNumber}
        shop={selectedShop}
        pickupTime={selectedTime}
        status={orderStatus}
        onArrived={() => {
          console.log("Customer arrived");
          alert("Спасибо! Подойдите к стойке для получения заказа.");
        }}
        t={t} // Pass t for i18n
      />
    );
  }

  if (currentView === "checkout" && selectedShop) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-10 bg-background border-b p-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setCurrentView("cart")}
              data-testid="button-back-checkout"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h2 className="font-semibold">Оформление заказа</h2>
              <p className="text-sm text-muted-foreground">{selectedShop.name}</p>
            </div>
          </div>
        </header>

        <div className="p-5 max-w-2xl mx-auto">
          <CheckoutForm
            totalRub={totalRub}
            selectedTime={selectedTime}
            onSubmit={handleSubmitOrder}
            t={t}
          />
        </div>
      </div>
    );
  }

  if (currentView === "cart" && selectedShop) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-10 bg-background border-b p-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setCurrentView("menu")}
              data-testid="button-back-cart"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h2 className="font-semibold">Корзина</h2>
              <p className="text-sm text-muted-foreground">{selectedShop.name}</p>
            </div>
          </div>
        </header>

        <div className="p-5 max-w-2xl mx-auto pb-32">
          <CartView
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveItem}
          />
        </div>

        {cartItems.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
            <Button
              className="w-full"
              size="lg"
              onClick={handleCheckout}
              data-testid="button-checkout"
            >
              Перейти к оплате • {totalRub.toLocaleString()}₽
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (currentView === "menu" && selectedShop) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-10 bg-background border-b p-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setCurrentView("detail")}
              data-testid="button-back-menu"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h2 className="font-semibold">{selectedShop.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedShop.address}</p>
            </div>
          </div>
        </header>

        <div className="p-5 max-w-2xl mx-auto pb-32">
          <TimeSlotPicker
            selectedTime={selectedTime}
            onTimeSelect={setSelectedTime}
          />

          <div className="mt-6">
            <h3 className="font-semibold mb-4">Меню</h3>
            <MenuBrowser
              products={mockProducts.filter((p) => p.shopId === selectedShop.id)}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>

        {cartItems.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
            <Button
              className="w-full relative"
              size="lg"
              onClick={() => setCurrentView("cart")}
              data-testid="button-view-cart"
            >
              <Badge
                variant="secondary"
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground"
              >
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </Badge>
              Корзина • {totalRub.toLocaleString()}₽
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (currentView === "detail" && selectedShop) {
    return (
      <CoffeeShopDetail
        shop={selectedShop}
        onClose={() => setCurrentView("map")}
        onOrder={handleOrder}
      />
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      <YandexMap
        shops={filteredShops}
        selectedShopId={selectedShop?.id}
        onMarkerClick={handleShopClick}
      />
      <div className="absolute top-4 left-4 z-30 flex gap-2">
        <Button
          size="sm"
          variant={language === "ru" ? "default" : "secondary"}
          className="rounded-full border shadow-sm text-xs px-4 py-1"
          onClick={() => setLanguage("ru")}
        >
          RU
        </Button>
        <Button
          size="sm"
          variant={language === "en" ? "default" : "secondary"}
          className="rounded-full border shadow-sm text-xs px-4 py-1"
          onClick={() => setLanguage("en")}
        >
          EN
        </Button>
      </div>
      <div className="absolute top-4 right-4 z-30">
        <Button
          size="icon"
          variant="ghost"
          className="bg-background/90 backdrop-blur-sm"
          onClick={() => setShowLoginModal(true)}
          data-testid="button-owner-login"
        >
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      <div className="absolute top-20 left-0 right-0 z-20">
        <FiltersBar
          coffeeShopsCount={filteredShops.length}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          onCategoryChange={setSelectedCategory}
          onBrandChange={setSelectedBrand}
          t={t}
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl shadow-2xl z-20">
        <CoffeeShopCarousel
          shops={filteredShops}
          onShopClick={handleShopClick}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          t={t}
        />
      </div>
      <OwnerLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
}
