import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ru" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ru: {
    "coffee.title": "Coffee Pickup",
    "coffee.subtitle": "Заказ кофе с самовывозом",
    "coffee.found": "Найдено",
    "coffee.shops": "кофеен",
    "coffee.from": "от",
    "coffee.rating": "рейтинг",
    "coffee.reviews": "отзывов",
    "coffee.hours": "Часы работы",
    "coffee.verified": "Проверено",
    "coffee.map": "Карта",
    "coffee.order": "Выбрать время и заказать",
    "coffee.menu": "Меню",
    "coffee.cart": "Корзина",
    "coffee.checkout": "Перейти к оплате",
    "coffee.payment": "Оплата",
    "coffee.sbp": "СБП (Система быстрых платежей)",
    "coffee.click": "Click",
    "coffee.payme": "Payme",
    "coffee.cash": "Наличными при получении",
    "coffee.order_number": "Заказ",
    "coffee.pickup_time": "Время самовывоза",
    "admin.title": "Админ панель",
    "admin.shops": "Мои кофейни",
    "admin.menu": "Меню",
    "admin.stats": "Статистика",
    "admin.settings": "Настройки",
  },
  en: {
    "coffee.title": "Coffee Pickup",
    "coffee.subtitle": "Order coffee for pickup",
    "coffee.found": "Found",
    "coffee.shops": "coffee shops",
    "coffee.from": "from",
    "coffee.rating": "rating",
    "coffee.reviews": "reviews",
    "coffee.hours": "Working hours",
    "coffee.verified": "Verified",
    "coffee.map": "Map",
    "coffee.order": "Select time and order",
    "coffee.menu": "Menu",
    "coffee.cart": "Cart",
    "coffee.checkout": "Go to checkout",
    "coffee.payment": "Payment",
    "coffee.sbp": "SBP (Fast Payment System)",
    "coffee.click": "Click",
    "coffee.payme": "Payme",
    "coffee.cash": "Cash on pickup",
    "coffee.order_number": "Order",
    "coffee.pickup_time": "Pickup time",
    "admin.title": "Admin Panel",
    "admin.shops": "My coffee shops",
    "admin.menu": "Menu",
    "admin.stats": "Statistics",
    "admin.settings": "Settings",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language") as Language | null;
    return saved || "ru";
  });

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
