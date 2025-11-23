import { ShoppingCart, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discountPercentage = product.discount || 0;
  const hasDiscount = discountPercentage > 0;

  return (
    <Card className="group hover-elevate overflow-hidden h-full flex flex-col" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.id}`}>
        <button className="relative w-full aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
          {hasDiscount && (
            <Badge
              className="absolute top-2 right-2 bg-destructive text-destructive-foreground"
              data-testid={`badge-discount-${product.id}`}
            >
              {discountPercentage}% OFF
            </Badge>
          )}
          {product.isBestseller && (
            <Badge
              className="absolute top-2 left-2 bg-primary text-primary-foreground"
              data-testid={`badge-bestseller-${product.id}`}
            >
              Bestseller
            </Badge>
          )}
          {product.isDealOfDay && (
            <Badge
              className="absolute top-2 left-2 bg-chart-2 text-primary-foreground"
              data-testid={`badge-deal-${product.id}`}
            >
              Deal of the Day
            </Badge>
          )}
        </button>
      </Link>

      <CardContent className="p-4 flex flex-col flex-1 gap-2">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1 bg-chart-2 text-primary-foreground px-2 py-0.5 rounded text-xs font-semibold">
            <span data-testid={`text-rating-${product.id}`}>{product.rating}</span>
            <Star className="w-3 h-3 fill-current" />
          </div>
          <span className="text-xs text-muted-foreground" data-testid={`text-reviews-${product.id}`}>
            ({product.reviewCount})
          </span>
        </div>

        {/* Title */}
        <Link href={`/product/${product.id}`}>
          <button className="text-left">
            <h3 className="font-medium text-sm md:text-base line-clamp-2 hover:text-primary transition-colors" data-testid={`text-name-${product.id}`}>
              {product.name}
            </h3>
          </button>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap mt-auto">
          <span className="text-2xl font-bold text-foreground" data-testid={`text-price-${product.id}`}>
            ₹{parseFloat(product.price).toLocaleString('en-IN')}
          </span>
          {hasDiscount && product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
              ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Stock status */}
        {product.stock > 0 ? (
          product.stock < 10 && (
            <p className="text-xs text-destructive font-medium" data-testid={`text-stock-${product.id}`}>
              Only {product.stock} left
            </p>
          )
        ) : (
          <p className="text-xs text-muted-foreground" data-testid={`text-out-of-stock-${product.id}`}>
            Out of stock
          </p>
        )}

        {/* Add to cart button */}
        <Button
          className="w-full mt-2"
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(product.id);
          }}
          disabled={product.stock === 0}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
