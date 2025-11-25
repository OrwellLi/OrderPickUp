import type { CoffeeShop, Product } from "@shared/schema";
import bonExterior from "@assets/generated_images/bon_coffee_shop_exterior.png";
import coffeeInterior from "@assets/generated_images/coffee_shop_interior.png";
import beansLeavesCafe from "@assets/generated_images/beans_&_leaves_cafe.png";
import cappuccinoPhoto from "@assets/generated_images/cappuccino_product_photo.png";
import americanoPhoto from "@assets/generated_images/americano_product_photo.png";
import icedLattePhoto from "@assets/generated_images/iced_latte_product_photo.png";
import croissantPhoto from "@assets/generated_images/croissant_dessert_photo.png";
import espressoPhoto from "@assets/generated_images/espresso_product_photo.png";

export const mockCoffeeShops: CoffeeShop[] = [
  {
    id: "1",
    name: "Bon! Amir Temur",
    brand: "Bon!",
    minPriceRub: 180,
    rating: 4.8,
    reviewsCount: 428,
    lat: 55.7558,
    lng: 37.6173,
    address: "Тверская улица, 12",
    workingHours: "08:00-23:00",
    photos: [bonExterior, coffeeInterior],
    verified: true,
    preparationTimeMin: 15,
    ownerId: null,
  },
  {
    id: "2",
    name: "Beans & Leaves",
    brand: "B&L",
    minPriceRub: 220,
    rating: 4.9,
    reviewsCount: 312,
    lat: 55.7512,
    lng: 37.6184,
    address: "Арбат, 23",
    workingHours: "07:00-22:30",
    photos: [beansLeavesCafe, coffeeInterior],
    verified: true,
    preparationTimeMin: 12,
    ownerId: null,
  },
  {
    id: "3",
    name: "Coffeetime City",
    brand: "Coffeetime",
    minPriceRub: 150,
    rating: 4.5,
    reviewsCount: 189,
    lat: 55.7600,
    lng: 37.6200,
    address: "Кузнецкий мост, 5",
    workingHours: "08:00-00:00",
    photos: [coffeeInterior],
    verified: false,
    preparationTimeMin: 20,
    ownerId: null,
  },
];

export const mockProducts: Product[] = [
  {
    id: "p1",
    shopId: "1",
    name: "Капучино",
    nameEn: "Cappuccino",
    category: "Кофе",
    priceRub: 250,
    photo: cappuccinoPhoto,
    popular: true,
    size: "300 мл",
  },
  {
    id: "p2",
    shopId: "1",
    name: "Американо",
    nameEn: "Americano",
    category: "Кофе",
    priceRub: 200,
    photo: americanoPhoto,
    popular: false,
    size: "250 мл",
  },
  {
    id: "p3",
    shopId: "1",
    name: "Латте Айс",
    nameEn: "Iced Latte",
    category: "Холодные",
    priceRub: 280,
    photo: icedLattePhoto,
    popular: true,
    size: "400 мл",
  },
  {
    id: "p4",
    shopId: "1",
    name: "Круассан",
    nameEn: "Croissant",
    category: "Десерты",
    priceRub: 180,
    photo: croissantPhoto,
    popular: false,
    size: null,
  },
  {
    id: "p5",
    shopId: "1",
    name: "Эспрессо",
    nameEn: "Espresso",
    category: "Кофе",
    priceRub: 150,
    photo: espressoPhoto,
    popular: false,
    size: "60 мл",
  },
];

export const categories = ["Кофе", "Десерты", "Чай", "Холодные"];
