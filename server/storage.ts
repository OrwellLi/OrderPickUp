import { db } from "./db";
import { coffeeShops, products, orders, orderItems, owners } from "@shared/schema";
import { eq } from "drizzle-orm";
import type {
  CoffeeShop,
  InsertCoffeeShop,
  Product,
  InsertProduct,
  Order,
  InsertOrder,
  OrderItem,
  InsertOrderItem,
  Owner,
  InsertOwner,
} from "@shared/schema";

export interface IStorage {
  // Coffee Shops
  getCoffeeShops(): Promise<CoffeeShop[]>;
  getCoffeeShop(id: string): Promise<CoffeeShop | undefined>;
  createCoffeeShop(shop: InsertCoffeeShop): Promise<CoffeeShop>;
  updateCoffeeShop(id: string, shop: Partial<InsertCoffeeShop>): Promise<CoffeeShop | undefined>;
  deleteCoffeeShop(id: string): Promise<void>;

  // Products
  getProducts(shopId?: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;

  // Orders
  getOrders(shopId?: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // Order Items
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;

  // Owners
  getOwner(id: string): Promise<Owner | undefined>;
  getOwnerByEmail(email: string): Promise<Owner | undefined>;
  createOwner(owner: InsertOwner): Promise<Owner>;
}

export class DbStorage implements IStorage {
  // Coffee Shops
  async getCoffeeShops(): Promise<CoffeeShop[]> {
    return db.select().from(coffeeShops);
  }

  async getCoffeeShop(id: string): Promise<CoffeeShop | undefined> {
    const result = await db.select().from(coffeeShops).where(eq(coffeeShops.id, id));
    return result[0];
  }

  async createCoffeeShop(shop: InsertCoffeeShop): Promise<CoffeeShop> {
    const result = await db.insert(coffeeShops).values(shop).returning();
    return result[0];
  }

  async updateCoffeeShop(id: string, shop: Partial<InsertCoffeeShop>): Promise<CoffeeShop | undefined> {
    const result = await db
      .update(coffeeShops)
      .set(shop)
      .where(eq(coffeeShops.id, id))
      .returning();
    return result[0];
  }

  async deleteCoffeeShop(id: string): Promise<void> {
    await db.delete(coffeeShops).where(eq(coffeeShops.id, id));
  }

  // Products
  async getProducts(shopId?: string): Promise<Product[]> {
    if (shopId) {
      return db.select().from(products).where(eq(products.shopId, shopId));
    }
    return db.select().from(products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await db
      .update(products)
      .set(product)
      .where(eq(products.id, id))
      .returning();
    return result[0];
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  // Orders
  async getOrders(shopId?: string): Promise<Order[]> {
    if (shopId) {
      return db.select().from(orders).where(eq(orders.shopId, shopId));
    }
    return db.select().from(orders);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await db.select().from(orders).where(eq(orders.id, id));
    return result[0];
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const maxOrderNum = await db
      .select({ max: db.sql<number>`MAX(order_number)` })
      .from(orders);
    const nextOrderNum = (maxOrderNum[0]?.max || 0) + 1;

    const result = await db
      .insert(orders)
      .values({ ...order, orderNumber: nextOrderNum })
      .returning();
    return result[0];
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const result = await db
      .update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    return result[0];
  }

  // Order Items
  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  }

  async createOrderItem(item: InsertOrderItem): Promise<OrderItem> {
    const result = await db.insert(orderItems).values(item).returning();
    return result[0];
  }

  // Owners
  async getOwner(id: string): Promise<Owner | undefined> {
    const result = await db.select().from(owners).where(eq(owners.id, id));
    return result[0];
  }

  async getOwnerByEmail(email: string): Promise<Owner | undefined> {
    const result = await db.select().from(owners).where(eq(owners.email, email));
    return result[0];
  }

  async createOwner(owner: InsertOwner): Promise<Owner> {
    const result = await db.insert(owners).values(owner).returning();
    return result[0];
  }
}

export class MockStorage implements IStorage {
  // Coffee Shops
  async getCoffeeShops() { return []; }
  async getCoffeeShop(id: string) { return undefined; }
  async createCoffeeShop(shop: any) { return { ...shop, id: 'mock' }; }
  async updateCoffeeShop(id: string, shop: any) { return undefined; }
  async deleteCoffeeShop(id: string) { }
  // Products
  async getProducts() { return []; }
  async getProduct(id: string) { return undefined; }
  async createProduct(product: any) { return { ...product, id: 'mock' }; }
  async updateProduct(id: string, product: any) { return undefined; }
  async deleteProduct(id: string) { }
  // Orders
  async getOrders() { return []; }
  async getOrder(id: string) { return undefined; }
  async createOrder(order: any) { return { ...order, id: 'mock' }; }
  async updateOrderStatus(id: string, status: string) { return undefined; }
  // Order Items
  async getOrderItems(orderId: string) { return []; }
  async createOrderItem(item: any) { return { ...item, id: 'mock' }; }
  // Owners
  async getOwner(id: string) { return undefined; }
  async getOwnerByEmail(email: string) { return undefined; }
  async createOwner(owner: any) { return { ...owner, id: 'mock' }; }
}

export const storage = db ? new DbStorage() : new MockStorage();
