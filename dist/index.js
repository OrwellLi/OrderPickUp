var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/index-prod.ts
import fs from "node:fs";
import path from "node:path";
import express2 from "express";

// server/app.ts
import express from "express";

// server/routes.ts
import { createServer } from "http";

// server/db.ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  coffeeShops: () => coffeeShops,
  insertCoffeeShopSchema: () => insertCoffeeShopSchema,
  insertOrderItemSchema: () => insertOrderItemSchema,
  insertOrderSchema: () => insertOrderSchema,
  insertOwnerSchema: () => insertOwnerSchema,
  insertProductSchema: () => insertProductSchema,
  orderItems: () => orderItems,
  orders: () => orders,
  owners: () => owners,
  products: () => products
});
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var coffeeShops = pgTable("coffee_shops", {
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
  ownerId: varchar("owner_id")
});
var products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shopId: varchar("shop_id").notNull(),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  category: text("category").notNull(),
  priceRub: integer("price_rub").notNull(),
  photo: text("photo").notNull(),
  popular: boolean("popular").notNull().default(false),
  size: text("size")
});
var orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: integer("order_number").notNull(),
  shopId: varchar("shop_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  pickupTime: text("pickup_time").notNull(),
  status: text("status").notNull().default("pending"),
  totalRub: integer("total_rub").notNull(),
  paymentMethod: text("payment_method").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});
var orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  productId: varchar("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  priceRub: integer("price_rub").notNull()
});
var owners = pgTable("owners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});
var insertCoffeeShopSchema = createInsertSchema(coffeeShops).omit({ id: true });
var insertProductSchema = createInsertSchema(products).omit({ id: true });
var insertOrderSchema = createInsertSchema(orders).omit({ id: true, orderNumber: true, createdAt: true });
var insertOrderItemSchema = createInsertSchema(orderItems).omit({ id: true });
var insertOwnerSchema = createInsertSchema(owners).omit({ id: true, createdAt: true });

// server/db.ts
var db = null;
var pool = null;
if (process.env.DATABASE_URL) {
  const connectionString = process.env.DATABASE_URL;
  const client = postgres(connectionString);
  db = drizzle(client, { schema: schema_exports });
  pool = client;
} else {
  console.warn("Warning: DATABASE_URL environment variable is not set. Database is disabled!");
}

// server/storage.ts
import { eq } from "drizzle-orm";
var DbStorage = class {
  // Coffee Shops
  async getCoffeeShops() {
    return db.select().from(coffeeShops);
  }
  async getCoffeeShop(id) {
    const result = await db.select().from(coffeeShops).where(eq(coffeeShops.id, id));
    return result[0];
  }
  async createCoffeeShop(shop) {
    const result = await db.insert(coffeeShops).values(shop).returning();
    return result[0];
  }
  async updateCoffeeShop(id, shop) {
    const result = await db.update(coffeeShops).set(shop).where(eq(coffeeShops.id, id)).returning();
    return result[0];
  }
  async deleteCoffeeShop(id) {
    await db.delete(coffeeShops).where(eq(coffeeShops.id, id));
  }
  // Products
  async getProducts(shopId) {
    if (shopId) {
      return db.select().from(products).where(eq(products.shopId, shopId));
    }
    return db.select().from(products);
  }
  async getProduct(id) {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }
  async createProduct(product) {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }
  async updateProduct(id, product) {
    const result = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return result[0];
  }
  async deleteProduct(id) {
    await db.delete(products).where(eq(products.id, id));
  }
  // Orders
  async getOrders(shopId) {
    if (shopId) {
      return db.select().from(orders).where(eq(orders.shopId, shopId));
    }
    return db.select().from(orders);
  }
  async getOrder(id) {
    const result = await db.select().from(orders).where(eq(orders.id, id));
    return result[0];
  }
  async createOrder(order) {
    const maxOrderNum = await db.select({ max: db.sql`MAX(order_number)` }).from(orders);
    const nextOrderNum = (maxOrderNum[0]?.max || 0) + 1;
    const result = await db.insert(orders).values({ ...order, orderNumber: nextOrderNum }).returning();
    return result[0];
  }
  async updateOrderStatus(id, status) {
    const result = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
    return result[0];
  }
  // Order Items
  async getOrderItems(orderId) {
    return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  }
  async createOrderItem(item) {
    const result = await db.insert(orderItems).values(item).returning();
    return result[0];
  }
  // Owners
  async getOwner(id) {
    const result = await db.select().from(owners).where(eq(owners.id, id));
    return result[0];
  }
  async getOwnerByEmail(email) {
    const result = await db.select().from(owners).where(eq(owners.email, email));
    return result[0];
  }
  async createOwner(owner) {
    const result = await db.insert(owners).values(owner).returning();
    return result[0];
  }
};
var MockStorage = class {
  // Coffee Shops
  async getCoffeeShops() {
    return [];
  }
  async getCoffeeShop(id) {
    return void 0;
  }
  async createCoffeeShop(shop) {
    return { ...shop, id: "mock" };
  }
  async updateCoffeeShop(id, shop) {
    return void 0;
  }
  async deleteCoffeeShop(id) {
  }
  // Products
  async getProducts() {
    return [];
  }
  async getProduct(id) {
    return void 0;
  }
  async createProduct(product) {
    return { ...product, id: "mock" };
  }
  async updateProduct(id, product) {
    return void 0;
  }
  async deleteProduct(id) {
  }
  // Orders
  async getOrders() {
    return [];
  }
  async getOrder(id) {
    return void 0;
  }
  async createOrder(order) {
    return { ...order, id: "mock" };
  }
  async updateOrderStatus(id, status) {
    return void 0;
  }
  // Order Items
  async getOrderItems(orderId) {
    return [];
  }
  async createOrderItem(item) {
    return { ...item, id: "mock" };
  }
  // Owners
  async getOwner(id) {
    return void 0;
  }
  async getOwnerByEmail(email) {
    return void 0;
  }
  async createOwner(owner) {
    return { ...owner, id: "mock" };
  }
};
var storage = db ? new DbStorage() : new MockStorage();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/coffee-shops", async (req, res) => {
    try {
      const shops = await storage.getCoffeeShops();
      res.json(shops);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch coffee shops" });
    }
  });
  app2.get("/api/coffee-shops/:id", async (req, res) => {
    try {
      const shop = await storage.getCoffeeShop(req.params.id);
      if (!shop) {
        return res.status(404).json({ error: "Coffee shop not found" });
      }
      res.json(shop);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch coffee shop" });
    }
  });
  app2.post("/api/coffee-shops", async (req, res) => {
    try {
      const parsed = insertCoffeeShopSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const shop = await storage.createCoffeeShop(parsed.data);
      res.status(201).json(shop);
    } catch (error) {
      res.status(500).json({ error: "Failed to create coffee shop" });
    }
  });
  app2.patch("/api/coffee-shops/:id", async (req, res) => {
    try {
      const shop = await storage.updateCoffeeShop(req.params.id, req.body);
      if (!shop) {
        return res.status(404).json({ error: "Coffee shop not found" });
      }
      res.json(shop);
    } catch (error) {
      res.status(500).json({ error: "Failed to update coffee shop" });
    }
  });
  app2.delete("/api/coffee-shops/:id", async (req, res) => {
    try {
      await storage.deleteCoffeeShop(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete coffee shop" });
    }
  });
  app2.get("/api/products", async (req, res) => {
    try {
      const shopId = req.query.shopId;
      const products2 = await storage.getProducts(shopId);
      res.json(products2);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });
  app2.post("/api/products", async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const product = await storage.createProduct(parsed.data);
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to create product" });
    }
  });
  app2.patch("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to update product" });
    }
  });
  app2.delete("/api/products/:id", async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });
  app2.get("/api/orders", async (req, res) => {
    try {
      const shopId = req.query.shopId;
      const orders2 = await storage.getOrders(shopId);
      res.json(orders2);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });
  app2.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      const items = await storage.getOrderItems(order.id);
      res.json({ ...order, items });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });
  app2.post("/api/orders", async (req, res) => {
    try {
      const parsed = insertOrderSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const order = await storage.createOrder(parsed.data);
      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to create order" });
    }
  });
  app2.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });
  app2.post("/api/order-items", async (req, res) => {
    try {
      const parsed = insertOrderItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const item = await storage.createOrderItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to create order item" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/app.ts
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
var app = express();
app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path2 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path2.startsWith("/api")) {
      let logLine = `${req.method} ${path2} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
async function runApp(setup) {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  await setup(app, server);
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
}

// server/index-prod.ts
async function serveStatic(app2, _server) {
  const distPath = path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express2.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
(async () => {
  await runApp(serveStatic);
})();
export {
  serveStatic
};
