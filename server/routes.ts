import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCoffeeShopSchema, insertProductSchema, insertOrderSchema, insertOrderItemSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Coffee Shops
  app.get("/api/coffee-shops", async (req, res) => {
    try {
      const shops = await storage.getCoffeeShops();
      res.json(shops);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch coffee shops" });
    }
  });

  app.get("/api/coffee-shops/:id", async (req, res) => {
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

  app.post("/api/coffee-shops", async (req, res) => {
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

  app.patch("/api/coffee-shops/:id", async (req, res) => {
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

  app.delete("/api/coffee-shops/:id", async (req, res) => {
    try {
      await storage.deleteCoffeeShop(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete coffee shop" });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const shopId = req.query.shopId as string | undefined;
      const products = await storage.getProducts(shopId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.post("/api/products", async (req, res) => {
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

  app.patch("/api/products/:id", async (req, res) => {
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

  app.delete("/api/products/:id", async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Orders
  app.get("/api/orders", async (req, res) => {
    try {
      const shopId = req.query.shopId as string | undefined;
      const orders = await storage.getOrders(shopId);
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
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

  app.post("/api/orders", async (req, res) => {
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

  app.patch("/api/orders/:id/status", async (req, res) => {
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

  // Order Items
  app.post("/api/order-items", async (req, res) => {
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

  const httpServer = createServer(app);
  return httpServer;
}
