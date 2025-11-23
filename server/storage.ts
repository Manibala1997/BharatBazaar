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
      { id: "electrical", name: "Electrical", slug: "electrical", icon: "/assets/generated_images/electronics_category_icon.png" },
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
      
      // Electrical
      { id: "prod-21", name: "Light Bulb LED 12W (Cool White, B22)", description: "Energy-efficient LED bulb that lasts up to 50,000 hours. Reduces electricity bill by 80%. Ideal for homes and offices.", categoryId: "electrical", price: "149.00", originalPrice: "249.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 2134, stock: 100, discount: 40, isBestseller: true, isDealOfDay: false },
      { id: "prod-22", name: "Ceiling Fan 1200mm (High Air Delivery, 3 Speed)", description: "Powerful ceiling fan with high air delivery. 1200mm diameter with 3-speed control. Energy-efficient motor and durable blades.", categoryId: "electrical", price: "2499.00", originalPrice: "3599.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 3456, stock: 25, discount: 31, isBestseller: true, isDealOfDay: true },
      { id: "prod-23", name: "Tube Light LED 20W (Cool White, 2 feet)", description: "LED tube light with instant on/off. No flickering, better light quality. Energy saving up to 70% compared to fluorescent.", categoryId: "electrical", price: "299.00", originalPrice: "449.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1876, stock: 60, discount: 33, isBestseller: false, isDealOfDay: false },
      { id: "prod-24", name: "Wall Switch (2 Gang, White, Polycarbonate)", description: "Durable polycarbonate switch plate. Smooth operation with safety features. ISI certified for Indian homes.", categoryId: "electrical", price: "79.00", originalPrice: "129.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.2", reviewCount: 876, stock: 150, discount: 39, isBestseller: false, isDealOfDay: false },
      { id: "prod-25", name: "Socket Outlet (2 Gang, 5A, White)", description: "Electrical socket with child safety shutters. Heavy-duty contact points for durability. Perfect for Indian electrical standards.", categoryId: "electrical", price: "99.00", originalPrice: "159.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1234, stock: 120, discount: 38, isBestseller: false, isDealOfDay: false },
      { id: "prod-26", name: "Extension Cord Reel (50 Meter, Heavy Duty)", description: "Heavy-duty extension cord with flame-retardant jacket. 50 meters length with convenient reel. For indoor and light outdoor use.", categoryId: "electrical", price: "1299.00", originalPrice: "1899.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 567, stock: 18, discount: 32, isBestseller: false, isDealOfDay: false },
      { id: "prod-27", name: "Electric Iron (Dry, 1000W, Automatic Shut-off)", description: "Lightweight and efficient electric iron with automatic shut-off after 30 minutes. Heats up quickly with adjustable temperature settings.", categoryId: "electrical", price: "649.00", originalPrice: "999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 2341, stock: 35, discount: 35, isBestseller: false, isDealOfDay: false },
      { id: "prod-28", name: "Electric Kettle (1.5L, Cordless, Stainless Steel)", description: "Fast heating cordless kettle. Boils water in 5 minutes. Auto shut-off and dry boil protection. Stainless steel body.", categoryId: "electrical", price: "549.00", originalPrice: "799.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 3789, stock: 45, discount: 31, isBestseller: true, isDealOfDay: false },
      { id: "prod-29", name: "Toaster (2 Slot, Auto Pop-up, Adjustable Temperature)", description: "Compact 2-slot toaster with 7 adjustable browning levels. Defrost and cancel functions. Crumb tray for easy cleaning.", categoryId: "electrical", price: "1199.00", originalPrice: "1799.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 1567, stock: 20, discount: 33, isBestseller: false, isDealOfDay: false },
      { id: "prod-30", name: "Microwave Oven (25L, Convection, Auto Cook)", description: "25-liter convection microwave with 24 auto-cook menus. Defrost function and 5-stage power control. Stainless steel cavity.", categoryId: "electrical", price: "9999.00", originalPrice: "14999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.6", reviewCount: 2134, stock: 12, discount: 33, isBestseller: true, isDealOfDay: false },
      { id: "prod-31", name: "Refrigerator (240L, Double Door, Frost-Free)", description: "Energy-efficient frost-free refrigerator with 240-liter capacity. Adjustable shelves, ice maker, and crisper drawer. Eco mode.", categoryId: "electrical", price: "21999.00", originalPrice: "31999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 4567, stock: 8, discount: 31, isBestseller: true, isDealOfDay: false },
      { id: "prod-32", name: "Washing Machine (6kg, Front Load, Auto)", description: "Front-load washing machine with 6kg capacity. 12 wash programs including gentle, heavy duty, and quick wash. Energy Star certified.", categoryId: "electrical", price: "19999.00", originalPrice: "29999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 3234, stock: 10, discount: 33, isBestseller: true, isDealOfDay: true },
      { id: "prod-33", name: "Air Conditioner (1.5 Ton, Split AC, Copper Tubing)", description: "1.5-ton split AC with copper tubing and R32 refrigerant. Eco mode for energy efficiency. Smart temperature control.", categoryId: "electrical", price: "28999.00", originalPrice: "42999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 2876, stock: 6, discount: 33, isBestseller: true, isDealOfDay: false },
      { id: "prod-34", name: "Heater (2000W, Room Heater, Oil Filled)", description: "Portable oil-filled heater for room heating. 3 heat settings and thermostat control. Silent operation and child safety lock.", categoryId: "electrical", price: "3499.00", originalPrice: "5499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1456, stock: 15, discount: 36, isBestseller: false, isDealOfDay: false },
      { id: "prod-35", name: "Vacuum Cleaner (1400W, Wet & Dry, 18L Capacity)", description: "Powerful wet and dry vacuum for home and office. 18-liter capacity with HEPA filter. Multiple attachments included.", categoryId: "electrical", price: "6999.00", originalPrice: "9999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 1876, stock: 12, discount: 30, isBestseller: false, isDealOfDay: false },
      { id: "prod-36", name: "Mixer Grinder (500W, 3 Jars, Stainless Steel)", description: "Powerful mixer grinder with 500W motor. Includes 3 jars for grinding, mixing, and chutney. Overload protection.", categoryId: "electrical", price: "2499.00", originalPrice: "3999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 5678, stock: 30, discount: 38, isBestseller: true, isDealOfDay: false },
      { id: "prod-37", name: "Blender (600W, Variable Speed, Plastic Jug)", description: "High-speed blender with 600W motor and variable speed control. 1.5L capacity for smoothies, soups, and juices.", categoryId: "electrical", price: "1899.00", originalPrice: "2999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 2345, stock: 25, discount: 37, isBestseller: false, isDealOfDay: false },
      { id: "prod-38", name: "Hair Dryer (1800W, Cool & Hot Settings, Folding Handle)", description: "Professional hair dryer with ionic technology. Includes concentrator nozzle and diffuser. Multiple heat and speed settings.", categoryId: "electrical", price: "1299.00", originalPrice: "1999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.2", reviewCount: 1678, stock: 35, discount: 35, isBestseller: false, isDealOfDay: false },
      { id: "prod-39", name: "Electric Shaver (Cordless, Wet & Dry, Rechargeable)", description: "Cordless electric shaver with dual-blade system. Waterproof design for wet and dry shaving. USB rechargeable battery.", categoryId: "electrical", price: "1599.00", originalPrice: "2499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 987, stock: 28, discount: 36, isBestseller: false, isDealOfDay: false },
      { id: "prod-40", name: "Water Pump (0.5 HP, Submersible, Copper Winding)", description: "Half horse power submersible pump with copper winding. For wells and tube wells. Efficient and durable.", categoryId: "electrical", price: "4999.00", originalPrice: "7499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 1234, stock: 10, discount: 33, isBestseller: false, isDealOfDay: false },
      { id: "prod-41", name: "Geyser (6L, Vertical, Copper Coil)", description: "6-liter vertical geyser with copper coil heating element. Fast heat-up time. Heavy-duty insulation for heat retention.", categoryId: "electrical", price: "6499.00", originalPrice: "9999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 2134, stock: 14, discount: 35, isBestseller: true, isDealOfDay: false },
      { id: "prod-42", name: "Electric Stove (Coil, Single Burner, Adjustable Heat)", description: "Single-burner electric stove with adjustable heat control. Coil heating element for efficient cooking. Lightweight and portable.", categoryId: "electrical", price: "849.00", originalPrice: "1299.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.2", reviewCount: 876, stock: 40, discount: 35, isBestseller: false, isDealOfDay: false },
      { id: "prod-43", name: "Laptop Charger (65W, USB-C, Fast Charging)", description: "Universal 65W USB-C laptop charger compatible with most laptops. Fast charging technology. Compact and portable design.", categoryId: "electrical", price: "1299.00", originalPrice: "1899.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 3456, stock: 50, discount: 32, isBestseller: true, isDealOfDay: false },
      { id: "prod-44", name: "Mobile Charger (20W, Fast Charging, USB-C)", description: "Fast-charging mobile charger with USB-C output. Compatible with all modern smartphones. Compact design fits any pocket.", categoryId: "electrical", price: "499.00", originalPrice: "799.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 6789, stock: 100, discount: 38, isBestseller: true, isDealOfDay: true },
      { id: "prod-45", name: "Power Bank (20000mAh, Dual USB, Fast Charging)", description: "20000mAh power bank with dual USB ports for charging two devices. LED display showing battery percentage. Compact size.", categoryId: "electrical", price: "1599.00", originalPrice: "2499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 4567, stock: 45, discount: 36, isBestseller: true, isDealOfDay: false },
      { id: "prod-46", name: "Electric Drill (550W, Keyless Chuck, Forward & Reverse)", description: "Powerful 550W electric drill for home and professional use. Keyless chuck for easy bit changes. Forward and reverse rotation.", categoryId: "electrical", price: "2199.00", originalPrice: "3499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1234, stock: 18, discount: 37, isBestseller: false, isDealOfDay: false },
      { id: "prod-47", name: "Electric Screwdriver (Cordless, USB Rechargeable)", description: "Cordless electric screwdriver with precision control. USB rechargeable battery. Includes multiple screwdriver bits.", categoryId: "electrical", price: "1299.00", originalPrice: "1999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 987, stock: 25, discount: 35, isBestseller: false, isDealOfDay: false },
      { id: "prod-48", name: "Inverter (500VA, 12V, Pure Sine Wave)", description: "500VA pure sine wave inverter for backup power. 12V input for battery connection. Suitable for lights and fans.", categoryId: "electrical", price: "4999.00", originalPrice: "7499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 2134, stock: 12, discount: 33, isBestseller: true, isDealOfDay: false },
      { id: "prod-49", name: "Stabilizer (500VA, Automatic Voltage, 160-280V)", description: "Automatic voltage stabilizer for protecting electrical appliances. Handles input voltage 160-280V. 500VA capacity.", categoryId: "electrical", price: "2999.00", originalPrice: "4499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1876, stock: 20, discount: 33, isBestseller: false, isDealOfDay: false },
      { id: "prod-50", name: "Television (43 inch, Full HD, LED, Android Smart)", description: "43-inch Full HD LED TV with Android smart features. Built-in WiFi and Google Play Store. Dolby audio for cinematic sound.", categoryId: "electrical", price: "18999.00", originalPrice: "28999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 3456, stock: 8, discount: 34, isBestseller: true, isDealOfDay: false },
      { id: "prod-51", name: "Printer (Inkjet, All-in-One, Print/Scan/Copy)", description: "All-in-one inkjet printer for home and small office. Print, scan, and copy functions. Wireless connectivity.", categoryId: "electrical", price: "5999.00", originalPrice: "8999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.3", reviewCount: 1567, stock: 10, discount: 33, isBestseller: false, isDealOfDay: false },
      { id: "prod-52", name: "Scanner (Document, A4, USB, 600 DPI)", description: "Portable A4 document scanner with USB connection. 600 DPI resolution for clear scans. Compact and lightweight.", categoryId: "electrical", price: "3499.00", originalPrice: "5499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.2", reviewCount: 876, stock: 12, discount: 36, isBestseller: false, isDealOfDay: false },
      { id: "prod-53", name: "Router (WiFi, Dual Band, 4 Antenna)", description: "Dual-band WiFi router with 4 external antennas for better coverage. AC1200 speed rating. Easy setup and management.", categoryId: "electrical", price: "2499.00", originalPrice: "3999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 2341, stock: 25, discount: 38, isBestseller: false, isDealOfDay: false },
      { id: "prod-54", name: "Projector (2000 Lumens, HD, LED, Home Theater)", description: "HD projector with 2000 lumens brightness. LED light source for 50,000 hours lifespan. HDMI and USB inputs.", categoryId: "electrical", price: "12999.00", originalPrice: "19999.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.5", reviewCount: 1234, stock: 8, discount: 35, isBestseller: true, isDealOfDay: false },
      { id: "prod-55", name: "Electric Oven (OTG, 25L, Rotisserie, Timer)", description: "25-liter electric oven with rotisserie function. Digital timer and temperature control. Convection heating for even cooking.", categoryId: "electrical", price: "5499.00", originalPrice: "8499.00", image: "/assets/generated_images/electronics_category_icon.png", rating: "4.4", reviewCount: 1678, stock: 15, discount: 35, isBestseller: true, isDealOfDay: false },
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
