import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, insertOrderSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Helper to get session ID from express-session
  const getSessionId = (req: any): string => {
    return req.sessionID;
  };

  // Auth endpoints
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      // Validate
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }

      // Check if user exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      // Create user (in production, password should be hashed)
      const user = await storage.createUser({ username, password });
      
      // Store in session
      (req.session as any).userId = user.id;
      (req.session as any).username = user.username;

      res.status(201).json({ id: user.id, username: user.username });
    } catch (error) {
      console.error("Error signing up:", error);
      res.status(500).json({ error: "Failed to create account" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      // Validate
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }

      // Find user
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Store in session
      (req.session as any).userId = user.id;
      (req.session as any).username = user.username;

      res.json({ id: user.id, username: user.username });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/user", async (req, res) => {
    const userId = (req.session as any).userId;
    const username = (req.session as any).username;
    
    if (userId && username) {
      res.json({ id: userId, username });
    } else {
      res.json(null);
    }
  });

  // GET /api/categories - Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  // GET /api/products - Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const categoryId = req.query.categoryId as string | undefined;
      
      if (categoryId) {
        const products = await storage.getProductsByCategoryId(categoryId);
        res.json(products);
      } else {
        const products = await storage.getProducts();
        res.json(products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // GET /api/products/:id - Get single product by ID
  app.get("/api/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const product = await storage.getProductById(id);
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  // GET /api/cart - Get cart items for current session
  app.get("/api/cart", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const cartItems = await storage.getCartItems(sessionId);
      res.json(cartItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  // POST /api/cart - Add item to cart
  app.post("/api/cart", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      
      // Validate request body
      const validationResult = insertCartItemSchema.safeParse({
        ...req.body,
        sessionId,
      });

      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid cart item data",
          details: validationResult.error.errors 
        });
      }

      const cartItem = await storage.addCartItem(validationResult.data);
      res.status(201).json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ error: "Failed to add item to cart" });
    }
  });

  // PATCH /api/cart/:id - Update cart item quantity
  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      // Validate quantity
      const quantitySchema = z.object({
        quantity: z.number().int().min(1).max(100),
      });

      const validationResult = quantitySchema.safeParse({ quantity });

      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid quantity",
          details: validationResult.error.errors 
        });
      }

      const updatedItem = await storage.updateCartItem(id, validationResult.data.quantity);
      
      if (!updatedItem) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.json(updatedItem);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  // DELETE /api/cart/:id - Remove item from cart
  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.removeCartItem(id);
      
      if (!success) {
        return res.status(404).json({ error: "Cart item not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error removing cart item:", error);
      res.status(500).json({ error: "Failed to remove cart item" });
    }
  });

  // POST /api/orders - Create a new order
  app.post("/api/orders", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      
      // Get cart items for the order
      const cartItems = await storage.getCartItems(sessionId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
      }

      // Calculate total
      const total = cartItems.reduce((sum, item) => {
        return sum + parseFloat(item.product.price) * item.quantity;
      }, 0);

      // Prepare order data
      const orderData = {
        ...req.body,
        sessionId,
        items: JSON.stringify(cartItems),  // Keep as string since schema expects text
        total: total.toString(),  // Convert to string for decimal column
      };

      // Validate order data
      const validationResult = insertOrderSchema.safeParse(orderData);

      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid order data",
          details: validationResult.error.errors 
        });
      }

      const order = await storage.createOrder(validationResult.data);
      
      // Clear cart after successful order
      for (const item of cartItems) {
        await storage.removeCartItem(item.id);
      }

      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
