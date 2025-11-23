import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Header } from "@/components/Header";
import { CategoryNav } from "@/components/CategoryNav";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductGrid } from "@/components/ProductGrid";
import { Cart } from "@/components/Cart";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import type { Product, Category, CartItemWithProduct } from "@shared/schema";
import megaSaleBanner from "@assets/generated_images/mega_sale_promotional_banner.png";
import deliveryBanner from "@assets/generated_images/delivery_service_banner.png";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  // Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Fetch products
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Fetch cart items
  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
  });

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Separate products by type
  const dealProducts = filteredProducts.filter((p) => p.isDealOfDay).slice(0, 5);
  const bestsellerProducts = filteredProducts.filter((p) => p.isBestseller).slice(0, 10);
  const topRatedProducts = filteredProducts
    .filter((p) => parseFloat(p.rating) >= 4.0)
    .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
    .slice(0, 10);
  const featuredProducts = filteredProducts.slice(0, 15);

  const handleAddToCart = async (productId: string) => {
    try {
      await apiRequest("POST", "/api/cart", { productId, quantity: 1 });
      await queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: "Product has been added to your cart",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add product to cart",
        variant: "destructive",
      });
    }
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    try {
      await apiRequest("PATCH", `/api/cart/${itemId}`, { quantity });
      await queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      });
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      await apiRequest("DELETE", `/api/cart/${itemId}`, {});
      await queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Removed from cart",
        description: "Item has been removed from your cart",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item",
        variant: "destructive",
      });
    }
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={setSearchQuery}
      />
      <CategoryNav categories={categories} />

      <main className="flex-1">
        {!searchQuery && <HeroCarousel />}

        <div className="max-w-7xl mx-auto px-4">
          {/* Category Grid */}
          {!searchQuery && categories.length > 0 && (
            <section className="py-8">
              <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6" data-testid="text-shop-by-category">
                Shop by Category
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className="flex flex-col items-center gap-3 p-4 rounded-lg hover-elevate active-elevate-2 group"
                    data-testid={`button-category-${category.slug}`}
                  >
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
                      <img
                        src={category.icon}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                    <span className="font-heading font-semibold text-sm text-center">
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Deal of the Day */}
          {!searchQuery && dealProducts.length > 0 && (
            <ProductGrid
              products={dealProducts}
              title="⚡ Deals of the Day"
              onAddToCart={handleAddToCart}
            />
          )}

          {/* Promotional Banner 1 */}
          {!searchQuery && (
            <div className="py-4">
              <img
                src={megaSaleBanner}
                alt="Mega Sale"
                className="w-full h-32 md:h-40 object-cover rounded-lg"
                data-testid="img-promo-banner-1"
              />
            </div>
          )}

          {/* Bestsellers */}
          {!searchQuery && bestsellerProducts.length > 0 && (
            <ProductGrid
              products={bestsellerProducts}
              title="🏆 Bestsellers"
              onAddToCart={handleAddToCart}
            />
          )}

          {/* Top Rated */}
          {!searchQuery && topRatedProducts.length > 0 && (
            <ProductGrid
              products={topRatedProducts}
              title="⭐ Top Rated Products"
              onAddToCart={handleAddToCart}
            />
          )}

          {/* Promotional Banner 2 */}
          {!searchQuery && (
            <div className="py-4">
              <img
                src={deliveryBanner}
                alt="Fast Delivery"
                className="w-full h-32 md:h-40 object-cover rounded-lg"
                data-testid="img-promo-banner-2"
              />
            </div>
          )}

          {/* Featured Products or Search Results */}
          <ProductGrid
            products={searchQuery ? filteredProducts : featuredProducts}
            title={searchQuery ? "Search Results" : "Featured Products"}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
