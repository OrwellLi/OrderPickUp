import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const coffeeShops = pgTable("coffee_shops", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  minPriceRub: integer("min_price_rub").notNull(),
  rating: real("rating").notNull(),
  reviewsCount: integer("reviews_count").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  address: text("address").notNull(),
  workingHours: text("working_hours").notNull(),
  photos: text("photos").array().notNull(),
  verified: boolean("verified").notNull().default(false),
  preparationTimeMin: integer("preparation_time_min").notNull().default(15),
  ownerId: varchar("owner_id"),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shopId: varchar("shop_id").notNull(),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  category: text("category").notNull(),
  priceRub: integer("price_rub").notNull(),
  photo: text("photo").notNull(),
  popular: boolean("popular").notNull().default(false),
  size: text("size"),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: integer("order_number").notNull(),
  shopId: varchar("shop_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  pickupTime: text("pickup_time").notNull(),
  status: text("status").notNull().default('pending'),
  totalRub: integer("total_rub").notNull(),
  paymentMethod: text("payment_method").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  productId: varchar("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  priceRub: integer("price_rub").notNull(),
});

export const owners = pgTable("owners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCoffeeShopSchema = createInsertSchema(coffeeShops).omit({ id: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, orderNumber: true, createdAt: true });
export const insertOrderItemSchema = createInsertSchema(orderItems).omit({ id: true });
export const insertOwnerSchema = createInsertSchema(owners).omit({ id: true, createdAt: true });

export type CoffeeShop = typeof coffeeShops.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Owner = typeof owners.$inferSelect;
export type InsertCoffeeShop = z.infer<typeof insertCoffeeShopSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
export type InsertOwner = z.infer<typeof insertOwnerSchema>;
