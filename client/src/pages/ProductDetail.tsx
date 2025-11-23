import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ShoppingCart, Star, Truck, ShieldCheck, RotateCcw, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cart } from "@/components/Cart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { Product, CartItemWithProduct } from "@shared/schema";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  // Fetch product
  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  // Fetch cart items
  const { data: cartItems = [] } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
  });

  const handleAddToCart = async () => {
    try {
      await apiRequest("POST", "/api/cart", { productId: id, quantity });
      await queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: `${quantity} item(s) added to your cart`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add product to cart",
        variant: "destructive",
      });
    }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    setIsCartOpen(true);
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header
          cartItemCount={cartItemCount}
          onCartClick={() => setIsCartOpen(true)}
          onSearchChange={() => {}}
        />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header
          cartItemCount={cartItemCount}
          onCartClick={() => setIsCartOpen(true)}
          onSearchChange={() => {}}
        />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground text-lg" data-testid="text-product-not-found">Product not found</p>
          <Link href="/">
            <Button data-testid="button-back-home">Back to Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const discountPercentage = product.discount || 0;
  const hasDiscount = discountPercentage > 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={() => {}}
      />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Shopping
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-detail"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Title and Badges */}
              <div>
                <div className="flex gap-2 mb-3">
                  {product.isBestseller && (
                    <Badge className="bg-primary text-primary-foreground" data-testid="badge-bestseller">
                      Bestseller
                    </Badge>
                  )}
                  {product.isDealOfDay && (
                    <Badge className="bg-chart-2 text-primary-foreground" data-testid="badge-deal">
                      Deal of the Day
                    </Badge>
                  )}
                </div>
                <h1 className="font-heading font-bold text-2xl md:text-4xl mb-2" data-testid="text-product-name">
                  {product.name}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-chart-2 text-primary-foreground px-3 py-1 rounded font-semibold">
                  <span data-testid="text-rating">{product.rating}</span>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-muted-foreground" data-testid="text-review-count">
                  {product.reviewCount} ratings
                </span>
              </div>

              {/* Price */}
              <div>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-4xl font-bold" data-testid="text-price">
                    ₹{parseFloat(product.price).toLocaleString('en-IN')}
                  </span>
                  {hasDiscount && product.originalPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through" data-testid="text-original-price">
                        ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
                      </span>
                      <Badge variant="destructive" data-testid="badge-discount">
                        {discountPercentage}% OFF
                      </Badge>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Inclusive of all taxes</p>
              </div>

              <Separator />

              {/* Stock Status */}
              <div>
                {product.stock > 0 ? (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-chart-2"></div>
                    <span className="text-chart-2 font-semibold" data-testid="text-in-stock">
                      In Stock
                    </span>
                    {product.stock < 10 && (
                      <span className="text-destructive text-sm" data-testid="text-limited-stock">
                        - Only {product.stock} left!
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive"></div>
                    <span className="text-destructive font-semibold" data-testid="text-out-of-stock">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Quantity and Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-semibold">Quantity:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      data-testid="button-decrease-quantity"
                    >
                      -
                    </Button>
                    <span className="w-12 text-center font-semibold" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                      data-testid="button-increase-quantity"
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    data-testid="button-add-to-cart"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    className="flex-1"
                    size="lg"
                    variant="secondary"
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    data-testid="button-buy-now"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>

              {/* Delivery Info */}
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">Free Delivery</p>
                      <p className="text-sm text-muted-foreground">Delivered in 2-4 business days</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">7 Days Return Policy</p>
                      <p className="text-sm text-muted-foreground">Easy returns and refunds</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">Secure Payments</p>
                      <p className="text-sm text-muted-foreground">100% secure transactions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-12">
            <Tabs defaultValue="description">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
                <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Product Description</h3>
                    <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                      {product.description}
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Customer Reviews</h3>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="text-4xl font-bold">{product.rating}</div>
                      <div>
                        <div className="flex items-center gap-1 mb-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= Math.round(parseFloat(product.rating))
                                  ? "fill-primary text-primary"
                                  : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Based on {product.reviewCount} reviews
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-center py-8" data-testid="text-no-reviews">
                      No written reviews yet. Be the first to review this product!
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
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
