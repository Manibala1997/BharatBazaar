import { type Category, type Product, type CartItem, type CartItemWithProduct, type Order, type InsertCartItem, type InsertOrder, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  
  // Products
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategoryId(categoryId: string): Promise<Product[]>;
  
  // Cart
  getCartItems(sessionId: string): Promise<CartItemWithProduct[]>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: string): Promise<boolean>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories with generated images
    const categories: Category[] = [
      { id: "electronics", name: "Electronics", slug: "electronics", icon: "/assets/generated_images/electronics_category_icon.png" },
      { id: "fashion", name: "Fashion", slug: "fashion", icon: "/assets/generated_images/fashion_category_icon.png" },
      { id: "home-kitchen", name: "Home & Kitchen", slug: "home-kitchen", icon: "/assets/generated_images/home_kitchen_category_icon.png" },
      { id: "books", name: "Books", slug: "books", icon: "/assets/generated_images/books_category_icon.png" },
      { id: "beauty", name: "Beauty", slug: "beauty", icon: "/assets/generated_images/beauty_category_icon.png" },
      { id: "sports", name: "Sports", slug: "sports", icon: "/assets/generated_images/sports_category_icon.png" },
      { id: "toys", name: "Toys", slug: "toys", icon: "/assets/generated_images/toys_category_icon.png" },
      { id: "groceries", name: "Groceries", slug: "groceries", icon: "/assets/generated_images/groceries_category_icon.png" },
    ];

    categories.forEach(cat => this.categories.set(cat.id, cat));

    // Seed products with realistic Indian market data
    const products: Product[] = [
      // Electronics
      { id: "prod-1", name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256GB)", description: "Experience the pinnacle of smartphone innovation with the Samsung Galaxy S24 Ultra. Featuring a stunning 6.8-inch Dynamic AMOLED display, powerful Snapdragon processor, and advanced AI camera system for professional-quality photos.", categoryId: "electronics", price: "124999.00", originalPrice: "134999.00", image: "/assets/generated_images/smartphone_product_image.png", rating: "4.6", reviewCount: 2847, stock: 15, discount: 7, isBestseller: true, isDealOfDay: false },
      { id: "prod-2", name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones", description: "Premium over-ear headphones with industry-leading noise cancellation, exceptional sound quality, and 30-hour battery life. Perfect for music lovers and frequent travelers.", categoryId: "electronics", price: "29990.00", originalPrice: "34990.00", image: "/assets/generated_images/headphones_product_image.png", rating: "4.7", reviewCount: 1523, stock: 8, discount: 14, isBestseller: true, isDealOfDay: true },
      { id: "prod-3", name: "Apple MacBook Air M2 (13-inch, 8GB RAM, 256GB SSD, Space Gray)", description: "Strikingly thin and fast with the powerful M2 chip. Features a brilliant Retina display, advanced camera and audio, and all-day battery life.", categoryId: "electronics", price: "99900.00", originalPrice: "119900.00", image: "/assets/generated_images/laptop_product_image.png", rating: "4.8", reviewCount: 892, stock: 5, discount: 17, isBestseller: true, isDealOfDay: false },
      { id: "prod-4", name: "Apple Watch Series 9 GPS (45mm, Midnight Aluminum)", description: "Advanced health features including ECG, blood oxygen monitoring, and sleep tracking. Stay connected with calls, messages, and notifications on your wrist.", categoryId: "electronics", price: "45900.00", originalPrice: "49900.00", image: "/assets/generated_images/smartwatch_product_image.png", rating: "4.5", reviewCount: 654, stock: 12, discount: 8, isBestseller: false, isDealOfDay: false },
      
      // Fashion
      { id: "prod-5", name: "Men's Premium Cotton Kurta Set (Royal Blue, Embroidered)", description: "Elegant traditional Indian wear perfect for festivals and special occasions. Made from premium cotton with intricate embroidery work. Comfortable fit for all-day wear.", categoryId: "fashion", price: "1899.00", originalPrice: "2999.00", image: "/assets/generated_images/mens_kurta_product_image.png", rating: "4.3", reviewCount: 456, stock: 25, discount: 37, isBestseller: false, isDealOfDay: true },
      { id: "prod-6", name: "Women's Pure Silk Banarasi Saree (Red with Golden Border)", description: "Exquisite handwoven Banarasi silk saree with traditional zari work. Perfect for weddings, festivals, and special celebrations. Comes with matching blouse piece.", categoryId: "fashion", price: "8999.00", originalPrice: "12999.00", image: "/assets/generated_images/saree_product_image.png", rating: "4.6", reviewCount: 789, stock: 6, discount: 31, isBestseller: true, isDealOfDay: false },
      { id: "prod-7", name: "Levi's Men's Regular Fit T-Shirt (Navy Blue, 100% Cotton)", description: "Classic crew neck t-shirt in soft, breathable cotton. Perfect for casual everyday wear. Available in multiple colors and sizes.", categoryId: "fashion", price: "699.00", originalPrice: "999.00", image: "/assets/generated_images/t-shirt_product_image.png", rating: "4.2", reviewCount: 1234, stock: 50, discount: 30, isBestseller: true, isDealOfDay: false },
      { id: "prod-8", name: "Nike Revolution 6 Running Shoes (Black/White, Men's)", description: "Lightweight and responsive running shoes with cushioned support. Breathable mesh upper and durable rubber outsole for long-lasting comfort.", categoryId: "fashion", price: "3495.00", originalPrice: "4495.00", image: "/assets/generated_images/running_shoes_product_image.png", rating: "4.4", reviewCount: 567, stock: 18, discount: 22, isBestseller: false, isDealOfDay: false },
      
      // Home & Kitchen
      { id: "prod-9", name: "Prestige Omega Deluxe Granite Non-Stick Cookware Set (7 Pieces)", description: "Complete cooking solution with fry pans, kadai, and sauce pan. Premium granite finish with induction base. PFOA-free coating for healthy cooking.", categoryId: "home-kitchen", price: "3599.00", originalPrice: "5999.00", image: "/assets/generated_images/cookware_set_product_image.png", rating: "4.5", reviewCount: 2341, stock: 20, discount: 40, isBestseller: true, isDealOfDay: true },
      { id: "prod-10", name: "Philips Air Fryer HD9252/90 (4.1L, 1400W, Digital Touch Panel)", description: "Cook your favorite fried foods with up to 90% less fat. Rapid Air technology for crispy results. Digital display with 7 preset menus.", categoryId: "home-kitchen", price: "9995.00", originalPrice: "12995.00", image: "/assets/generated_images/cookware_set_product_image.png", rating: "4.6", reviewCount: 1876, stock: 7, discount: 23, isBestseller: true, isDealOfDay: false },
      { id: "prod-11", name: "Amazon Basics Microfiber Bed Sheet Set (Queen Size, Gray)", description: "Soft and breathable microfiber sheets. Includes fitted sheet, flat sheet, and two pillow covers. Machine washable and fade-resistant.", categoryId: "home-kitchen", price: "1299.00", originalPrice: "1999.00", image: "/assets/generated_images/cookware_set_product_image.png", rating: "4.1", reviewCount: 3456, stock: 35, discount: 35, isBestseller: false, isDealOfDay: false },
      
      // Books
      { id: "prod-12", name: "The Palace of Illusions by Chitra Banerjee Divakaruni (Paperback)", description: "A magnificent retelling of the Indian epic Mahabharata from Draupadi's perspective. Award-winning author brings fresh insight to this timeless tale.", categoryId: "books", price: "299.00", originalPrice: "399.00", image: "/assets/generated_images/fiction_book_product_image.png", rating: "4.7", reviewCount: 4521, stock: 42, discount: 25, isBestseller: true, isDealOfDay: false },
      { id: "prod-13", name: "Atomic Habits by James Clear (Hardcover)", description: "Transform your life with tiny changes that lead to remarkable results. International bestseller on building good habits and breaking bad ones.", categoryId: "books", price: "599.00", originalPrice: "799.00", image: "/assets/generated_images/fiction_book_product_image.png", rating: "4.8", reviewCount: 6789, stock: 28, discount: 25, isBestseller: true, isDealOfDay: true },
      { id: "prod-14", name: "Think Like a Monk by Jay Shetty (Paperback)", description: "Learn to calm your mind, find your purpose, and live with greater focus and compassion. Ancient wisdom meets modern lifestyle.", categoryId: "books", price: "349.00", originalPrice: "499.00", image: "/assets/generated_images/fiction_book_product_image.png", rating: "4.6", reviewCount: 3234, stock: 55, discount: 30, isBestseller: false, isDealOfDay: false },
      
      // Beauty
      { id: "prod-15", name: "Lakme 9 to 5 Primer + Matte Lipstick Combo (Rosy Sunday)", description: "Long-lasting matte finish lipstick enriched with vitamin E. Smooth application and intense color payoff. Lasts up to 8 hours.", categoryId: "beauty", price: "575.00", originalPrice: "850.00", image: "/assets/generated_images/makeup_kit_product_image.png", rating: "4.4", reviewCount: 2156, stock: 30, discount: 32, isBestseller: true, isDealOfDay: false },
      { id: "prod-16", name: "Mamaearth Vitamin C Face Wash (100ml, Natural)", description: "Gentle face wash with vitamin C and turmeric. Brightens skin tone and removes impurities. Suitable for all skin types.", categoryId: "beauty", price: "249.00", originalPrice: "349.00", image: "/assets/generated_images/makeup_kit_product_image.png", rating: "4.3", reviewCount: 5678, stock: 60, discount: 29, isBestseller: false, isDealOfDay: false },
      
      // Sports
      { id: "prod-17", name: "Cosco Cricket Bat (English Willow, Short Handle, Full Size)", description: "Professional-grade cricket bat made from premium English willow. Perfect balance and powerful hitting performance. Ideal for serious players.", categoryId: "sports", price: "2499.00", originalPrice: "3499.00", image: "/assets/generated_images/running_shoes_product_image.png", rating: "4.5", reviewCount: 876, stock: 15, discount: 29, isBestseller: false, isDealOfDay: false },
      { id: "prod-18", name: "Nivia Storm Football (Size 5, Red/White)", description: "FIFA approved synthetic football. Durable construction with excellent air retention. Suitable for practice and matches.", categoryId: "sports", price: "599.00", originalPrice: "899.00", image: "/assets/generated_images/running_shoes_product_image.png", rating: "4.2", reviewCount: 1234, stock: 40, discount: 33, isBestseller: false, isDealOfDay: true },
      
      // Toys
      { id: "prod-19", name: "Hot Wheels 20 Car Gift Pack (Die-Cast Metal Cars)", description: "Collection of 20 authentic Hot Wheels vehicles. Perfect gift for collectors and young racing fans. Each car features realistic details.", categoryId: "toys", price: "1499.00", originalPrice: "1999.00", image: "/assets/generated_images/toy_car_product_image.png", rating: "4.7", reviewCount: 2345, stock: 22, discount: 25, isBestseller: true, isDealOfDay: false },
      { id: "prod-20", name: "LEGO Classic Medium Creative Brick Box (486 Pieces)", description: "Endless building possibilities with 35 different colors. Includes windows, eyes, and wheels. Perfect for ages 4+.", categoryId: "toys", price: "2999.00", originalPrice: "3999.00", image: "/assets/generated_images/toy_car_product_image.png", rating: "4.8", reviewCount: 1567, stock: 18, discount: 25, isBestseller: false, isDealOfDay: false },
    ];

    products.forEach(prod => this.products.set(prod.id, prod));
  }

  // User methods
  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategoryId(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.categoryId === categoryId);
  }

  // Cart methods
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    const itemsWithProducts: CartItemWithProduct[] = [];
    
    for (const item of items) {
      const product = await this.getProductById(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addCartItem(insertItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.productId === insertItem.productId && item.sessionId === insertItem.sessionId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += insertItem.quantity;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }

    const id = randomUUID();
    const item: CartItem = { ...insertItem, id };
    this.cartItems.set(id, item);
    return item;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeCartItem(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  // Order methods
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: "pending",
    };
    this.orders.set(id, order);
    return order;
  }
}

export const storage = new MemStorage();
