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
    // Seed categories - Grocery focused
    const categories: Category[] = [
      { id: "grains", name: "Grains", slug: "grains", icon: "/assets/generated_images/basmati_rice_5kg.png" },
      { id: "vegetables", name: "Vegetables", slug: "vegetables", icon: "/assets/generated_images/fresh_tomatoes_1kg.png" },
      { id: "fruits", name: "Fruits", slug: "fruits", icon: "/assets/generated_images/fresh_bananas_500g.png" },
      { id: "dairy", name: "Dairy", slug: "dairy", icon: "/assets/generated_images/fresh_milk_1l.png" },
      { id: "oils", name: "Oils & Condiments", slug: "oils", icon: "/assets/generated_images/cooking_oil_1l.png" },
      { id: "spices", name: "Spices", slug: "spices", icon: "/assets/generated_images/turmeric_powder.png" },
      { id: "pulses", name: "Pulses & Beans", slug: "pulses", icon: "/assets/generated_images/red_lentils_1kg.png" },
      { id: "beverages", name: "Beverages", slug: "beverages", icon: "/assets/generated_images/tea_powder_250g.png" },
    ];

    categories.forEach(cat => this.categories.set(cat.id, cat));

    // Seed products - All grocery items
    const products: Product[] = [
      // Grains & Staples
      { id: "prod-1", name: "Basmati Rice 5kg (Premium White)", description: "Long-grain premium basmati rice. Perfect for biryani, pulao, and everyday cooking. Clean grains with minimal broken rice.", categoryId: "grains", price: "299.00", originalPrice: "349.00", image: "/assets/generated_images/basmati_rice_5kg.png", rating: "4.6", reviewCount: 2847, stock: 50, discount: 14, isBestseller: true, isDealOfDay: false },
      { id: "prod-2", name: "Whole Wheat Flour 2kg (Maida)", description: "Stone-ground whole wheat flour for making roti, bread, and other Indian flat breads. No additives or preservatives.", categoryId: "grains", price: "99.00", originalPrice: "129.00", image: "/assets/generated_images/wheat_flour_2kg.png", rating: "4.7", reviewCount: 1523, stock: 80, discount: 23, isBestseller: true, isDealOfDay: true },
      { id: "prod-3", name: "Sona Masoori Rice 5kg (Premium)", description: "Medium grain rice suitable for daily cooking. Light and fluffy after cooking. Rich in nutrients.", categoryId: "grains", price: "249.00", originalPrice: "299.00", image: "/assets/generated_images/basmati_rice_5kg.png", rating: "4.8", reviewCount: 892, stock: 45, discount: 17, isBestseller: true, isDealOfDay: false },
      { id: "prod-4", name: "Suji (Semolina) 1kg (Fine Quality)", description: "Fine semolina for making upma, halwa, and baking. No lumps or impurities. Suitable for all recipes.", categoryId: "grains", price: "45.00", originalPrice: "59.00", image: "/assets/generated_images/wheat_flour_2kg.png", rating: "4.5", reviewCount: 654, stock: 60, discount: 24, isBestseller: false, isDealOfDay: false },

      // Vegetables
      { id: "prod-5", name: "Fresh Tomatoes 1kg (Ripe Red)", description: "Fresh, locally grown tomatoes. Perfect for curries, salads, and sauces. Rich in lycopene and vitamin C.", categoryId: "vegetables", price: "49.00", originalPrice: "69.00", image: "/assets/generated_images/fresh_tomatoes_1kg.png", rating: "4.3", reviewCount: 456, stock: 100, discount: 29, isBestseller: false, isDealOfDay: true },
      { id: "prod-6", name: "Fresh Potatoes 1kg (Floury)", description: "Premium quality floury potatoes. Ideal for fries, curries, and mashing. No sprouting or damage.", categoryId: "vegetables", price: "39.00", originalPrice: "59.00", image: "/assets/generated_images/potatoes_1kg.png", rating: "4.6", reviewCount: 789, stock: 120, discount: 34, isBestseller: true, isDealOfDay: false },
      { id: "prod-7", name: "Fresh Onions 1kg (Premium)", description: "Fresh, crisp onions. Essential ingredient for Indian cooking. Long shelf life.", categoryId: "vegetables", price: "29.00", originalPrice: "49.00", image: "/assets/generated_images/fresh_onions_1kg.png", rating: "4.2", reviewCount: 1234, stock: 150, discount: 41, isBestseller: true, isDealOfDay: false },
      { id: "prod-8", name: "Fresh Garlic 250g (Indian)", description: "Fresh Indian garlic. Strong aromatic flavor. Rich in antioxidants. Perfect for curries and sautés.", categoryId: "vegetables", price: "59.00", originalPrice: "89.00", image: "/assets/generated_images/fresh_garlic_250g.png", rating: "4.4", reviewCount: 567, stock: 80, discount: 34, isBestseller: false, isDealOfDay: false },
      { id: "prod-9", name: "Fresh Ginger 250g (Young)", description: "Young fresh ginger with thin skin. Great for tea, curries, and medicinal uses. Natural immunity booster.", categoryId: "vegetables", price: "69.00", originalPrice: "99.00", image: "/assets/generated_images/fresh_ginger_250g.png", rating: "4.3", reviewCount: 456, stock: 70, discount: 30, isBestseller: false, isDealOfDay: false },
      { id: "prod-10", name: "Fresh Cabbage 1kg (Green)", description: "Crisp green cabbage. Rich in vitamin K and fiber. Great for salads and cooked dishes.", categoryId: "vegetables", price: "35.00", originalPrice: "55.00", image: "/assets/generated_images/fresh_cabbage_1kg.png", rating: "4.2", reviewCount: 345, stock: 90, discount: 36, isBestseller: false, isDealOfDay: false },
      { id: "prod-11", name: "Fresh Spinach 250g (Organic)", description: "Fresh organic spinach leaves. Iron-rich and nutritious. Perfect for palak paneer and salads.", categoryId: "vegetables", price: "39.00", originalPrice: "59.00", image: "/assets/generated_images/fresh_spinach_250g.png", rating: "4.5", reviewCount: 234, stock: 60, discount: 34, isBestseller: false, isDealOfDay: false },
      { id: "prod-12", name: "Fresh Carrots 500g (Orange)", description: "Sweet orange carrots. Rich in beta-carotene. Great for health and cooking. No pesticides.", categoryId: "vegetables", price: "29.00", originalPrice: "49.00", image: "/assets/generated_images/fresh_carrots_500g.png", rating: "4.4", reviewCount: 234, stock: 80, discount: 41, isBestseller: false, isDealOfDay: false },
      { id: "prod-13", name: "Bell Pepper 500g (Mix Colors)", description: "Mix of red, yellow, and green bell peppers. Fresh and crispy. Great for cooking and salads.", categoryId: "vegetables", price: "89.00", originalPrice: "129.00", image: "/assets/generated_images/bell_pepper_500g.png", rating: "4.3", reviewCount: 123, stock: 50, discount: 31, isBestseller: false, isDealOfDay: false },
      { id: "prod-14", name: "Fresh Cucumber 500g (Indian)", description: "Indian variety cucumber. Cooling properties. Perfect for salads and raita. High water content.", categoryId: "vegetables", price: "35.00", originalPrice: "55.00", image: "/assets/generated_images/fresh_cucumber_500g.png", rating: "4.2", reviewCount: 112, stock: 70, discount: 36, isBestseller: false, isDealOfDay: false },

      // Fruits
      { id: "prod-15", name: "Fresh Bananas 500g (Ripe Yellow)", description: "Yellow ripe bananas. Sweet and creamy. Rich in potassium and vitamin B. Perfect for breakfast.", categoryId: "fruits", price: "39.00", originalPrice: "59.00", image: "/assets/generated_images/fresh_bananas_500g.png", rating: "4.6", reviewCount: 2345, stock: 100, discount: 34, isBestseller: true, isDealOfDay: false },
      { id: "prod-16", name: "Fresh Apples 500g (Red Delicious)", description: "Crispy red apples. Sweet taste with slight tartness. Great for health and snacking. Imported quality.", categoryId: "fruits", price: "149.00", originalPrice: "199.00", image: "/assets/generated_images/fresh_apples_500g.png", rating: "4.7", reviewCount: 1876, stock: 60, discount: 25, isBestseller: true, isDealOfDay: false },
      { id: "prod-17", name: "Fresh Oranges 500g (Sweet)", description: "Sweet juicy oranges. Rich in vitamin C. Great for juice and fresh eating. No preservatives.", categoryId: "fruits", price: "99.00", originalPrice: "139.00", image: "/assets/generated_images/fresh_oranges_500g.png", rating: "4.5", reviewCount: 1234, stock: 80, discount: 29, isBestseller: true, isDealOfDay: true },

      // Dairy
      { id: "prod-18", name: "Fresh Milk 1L (Pasteurized)", description: "Fresh pasteurized cow milk. Rich in calcium and protein. Perfect for tea, coffee, and cooking.", categoryId: "dairy", price: "59.00", originalPrice: "79.00", image: "/assets/generated_images/fresh_milk_1l.png", rating: "4.5", reviewCount: 3789, stock: 150, discount: 25, isBestseller: true, isDealOfDay: false },
      { id: "prod-19", name: "Eggs Dozen (Farm Fresh, Brown)", description: "12 fresh brown eggs from farm-raised hens. Rich in omega-3. Perfect for cooking and baking.", categoryId: "dairy", price: "79.00", originalPrice: "109.00", image: "/assets/generated_images/eggs_dozen.png", rating: "4.6", reviewCount: 1567, stock: 120, discount: 28, isBestseller: true, isDealOfDay: false },
      { id: "prod-20", name: "Paneer 200g (Fresh)", description: "Fresh homemade style paneer. Soft and crumbly. Perfect for palak paneer and paneer tikka.", categoryId: "dairy", price: "99.00", originalPrice: "139.00", image: "/assets/generated_images/paneer_200g.png", rating: "4.4", reviewCount: 876, stock: 80, discount: 29, isBestseller: false, isDealOfDay: false },
      { id: "prod-21", name: "Yogurt 500ml (Plain, Probiotic)", description: "Plain yogurt with live probiotics. Aids digestion. Perfect for raita and cooking. No added sugar.", categoryId: "dairy", price: "39.00", originalPrice: "59.00", image: "/assets/generated_images/yogurt_500ml.png", rating: "4.3", reviewCount: 654, stock: 100, discount: 34, isBestseller: false, isDealOfDay: false },
      { id: "prod-22", name: "Butter 200g (Pure, Unsalted)", description: "Pure unsalted butter. Rich in fat-soluble vitamins. Perfect for cooking and baking. No preservatives.", categoryId: "dairy", price: "199.00", originalPrice: "259.00", image: "/assets/generated_images/butter_200g.png", rating: "4.5", reviewCount: 456, stock: 60, discount: 23, isBestseller: false, isDealOfDay: false },

      // Oils & Condiments
      { id: "prod-23", name: "Sunflower Oil 1L (Refined)", description: "Pure refined sunflower oil. Light in flavor. Rich in linoleic acid. Perfect for cooking.", categoryId: "oils", price: "139.00", originalPrice: "179.00", image: "/assets/generated_images/cooking_oil_1l.png", rating: "4.4", reviewCount: 2134, stock: 100, discount: 22, isBestseller: true, isDealOfDay: false },
      { id: "prod-24", name: "Mustard Oil 1L (Cold Pressed)", description: "Cold-pressed mustard oil. Strong flavor. Rich in omega-3 fatty acids. Great for Indian cooking.", categoryId: "oils", price: "179.00", originalPrice: "239.00", image: "/assets/generated_images/mustard_oil_1l.png", rating: "4.6", reviewCount: 1876, stock: 80, discount: 25, isBestseller: true, isDealOfDay: false },
      { id: "prod-25", name: "Table Salt 1kg (Iodized)", description: "Pure iodized table salt. Essential mineral for health. Free-flowing with anti-caking agent.", categoryId: "oils", price: "19.00", originalPrice: "29.00", image: "/assets/generated_images/table_salt_1kg.png", rating: "4.3", reviewCount: 876, stock: 150, discount: 34, isBestseller: false, isDealOfDay: false },
      { id: "prod-26", name: "Sugar 1kg (White Granulated)", description: "Pure white granulated sugar. Sweet taste. Perfect for cooking, baking, and beverages.", categoryId: "oils", price: "39.00", originalPrice: "59.00", image: "/assets/generated_images/sugar_1kg.png", rating: "4.2", reviewCount: 1234, stock: 120, discount: 34, isBestseller: false, isDealOfDay: false },
      { id: "prod-27", name: "Jaggery 500g (Organic)", description: "Organic jaggery made from sugarcane. Rich in minerals. Great for health and traditional sweets.", categoryId: "oils", price: "89.00", originalPrice: "129.00", image: "/assets/generated_images/sugar_1kg.png", rating: "4.5", reviewCount: 567, stock: 70, discount: 31, isBestseller: false, isDealOfDay: false },

      // Spices
      { id: "prod-28", name: "Turmeric Powder 100g (Pure)", description: "Pure turmeric powder. Golden color. Rich in curcumin. Essential spice for Indian cooking.", categoryId: "spices", price: "49.00", originalPrice: "69.00", image: "/assets/generated_images/turmeric_powder.png", rating: "4.5", reviewCount: 2134, stock: 100, discount: 29, isBestseller: true, isDealOfDay: false },
      { id: "prod-29", name: "Coriander Powder 100g (Roasted)", description: "Roasted coriander powder. Fragrant and warm. Perfect for curries and spice blends.", categoryId: "spices", price: "49.00", originalPrice: "69.00", image: "/assets/generated_images/coriander_powder.png", rating: "4.3", reviewCount: 1876, stock: 90, discount: 29, isBestseller: false, isDealOfDay: false },
      { id: "prod-30", name: "Chili Powder 100g (Hot, Kashmiri)", description: "Hot Kashmiri chili powder. Deep red color. Perfect for curries and spice blends. Non-GMO.", categoryId: "spices", price: "59.00", originalPrice: "79.00", image: "/assets/generated_images/chili_powder.png", rating: "4.2", reviewCount: 1567, stock: 80, discount: 25, isBestseller: false, isDealOfDay: false },
      { id: "prod-31", name: "Cumin Seeds 100g (Whole)", description: "Aromatic cumin seeds. Essential for tempering and cooking. Rich flavor. No moisture.", categoryId: "spices", price: "79.00", originalPrice: "109.00", image: "/assets/generated_images/cumin_seeds.png", rating: "4.4", reviewCount: 1234, stock: 70, discount: 28, isBestseller: false, isDealOfDay: false },
      { id: "prod-32", name: "Green Cardamom 50g (Whole)", description: "Green cardamom pods. Fragrant aroma. Perfect for tea, rice, and sweet dishes. Premium quality.", categoryId: "spices", price: "99.00", originalPrice: "139.00", image: "/assets/generated_images/green_cardamom.png", rating: "4.6", reviewCount: 987, stock: 60, discount: 29, isBestseller: false, isDealOfDay: false },

      // Pulses & Beans
      { id: "prod-33", name: "Red Lentils 1kg (Masoor Dal)", description: "Split red lentils. Quick cooking time. Rich in protein and fiber. Perfect for dal and soups.", categoryId: "pulses", price: "89.00", originalPrice: "129.00", image: "/assets/generated_images/red_lentils_1kg.png", rating: "4.5", reviewCount: 1876, stock: 100, discount: 31, isBestseller: true, isDealOfDay: false },
      { id: "prod-34", name: "Chickpeas 1kg (White, Dried)", description: "Dried white chickpeas. Protein-rich. Great for chaat, curries, and salads. Soak before cooking.", categoryId: "pulses", price: "129.00", originalPrice: "179.00", image: "/assets/generated_images/chickpeas_1kg.png", rating: "4.3", reviewCount: 1234, stock: 80, discount: 28, isBestseller: false, isDealOfDay: false },
      { id: "prod-35", name: "Moong Dal 1kg (Yellow Split)", description: "Yellow split moong dal. Light and easy to digest. Quick cooking. Great for khichdi and dal.", categoryId: "pulses", price: "99.00", originalPrice: "149.00", image: "/assets/generated_images/red_lentils_1kg.png", rating: "4.4", reviewCount: 987, stock: 90, discount: 34, isBestseller: false, isDealOfDay: false },

      // Beverages
      { id: "prod-36", name: "Tea Powder 250g (Assam Black)", description: "Strong Assam black tea. Rich in antioxidants. Perfect for morning tea. Full-bodied flavor.", categoryId: "beverages", price: "199.00", originalPrice: "279.00", image: "/assets/generated_images/tea_powder_250g.png", rating: "4.6", reviewCount: 2341, stock: 100, discount: 29, isBestseller: true, isDealOfDay: false },
      { id: "prod-37", name: "Coffee Powder 250g (Robusta Blend)", description: "Roasted robusta coffee powder. Strong and aromatic. Perfect for Indian filter coffee.", categoryId: "beverages", price: "249.00", originalPrice: "329.00", image: "/assets/generated_images/coffee_powder_250g.png", rating: "4.5", reviewCount: 1567, stock: 80, discount: 24, isBestseller: false, isDealOfDay: false },
      { id: "prod-38", name: "Almonds 200g (Raw, Whole)", description: "Raw whole almonds. Rich in vitamin E and healthy fats. Perfect for snacking and cooking.", categoryId: "beverages", price: "349.00", originalPrice: "449.00", image: "/assets/generated_images/almonds_200g.png", rating: "4.7", reviewCount: 1876, stock: 70, discount: 22, isBestseller: false, isDealOfDay: false },
      { id: "prod-39", name: "Bread Loaf (Multi-Grain, Fresh)", description: "Fresh multi-grain bread loaf. Rich in fiber. Soft and fluffy. Great for breakfast.", categoryId: "beverages", price: "59.00", originalPrice: "79.00", image: "/assets/generated_images/bread_loaf.png", rating: "4.4", reviewCount: 1234, stock: 50, discount: 25, isBestseller: false, isDealOfDay: false },
    ];

    products.forEach(product => this.products.set(product.id, product));

    // Add test user
    const testUser: User = {
      id: "user-1",
      username: "testuser",
      password: "hashed_password_123"
    };
    this.users.set("testuser", testUser);
  }

  // Users
  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.get(username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: randomUUID(),
      username: user.username,
      password: user.password,
    };
    this.users.set(newUser.username, newUser);
    return newUser;
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    for (const category of this.categories.values()) {
      if (category.slug === slug) {
        return category;
      }
    }
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategoryId(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.categoryId === categoryId
    );
  }

  // Cart
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const cartItems = Array.from(this.cartItems.values()).filter(
      (item) => item.sessionId === sessionId
    );
    return cartItems.map((item) => ({
      ...item,
      product: this.products.get(item.productId)!,
    }));
  }

  async addCartItem(item: InsertCartItem): Promise<CartItem> {
    const cartItem: CartItem = {
      id: randomUUID(),
      ...item,
    };
    this.cartItems.set(cartItem.id, cartItem);
    return cartItem;
  }

  async updateCartItem(
    id: string,
    quantity: number
  ): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
  }

  async removeCartItem(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  // Orders
  async createOrder(order: InsertOrder): Promise<Order> {
    const newOrder: Order = {
      id: randomUUID(),
      ...order,
    };
    this.orders.set(newOrder.id, newOrder);
    return newOrder;
  }
}
export const storage = new MemStorage();
