import { ProductCard } from "./ProductCard";
import type { Product } from "@shared/schema";

interface ProductGridProps {
  products: Product[];
  title?: string;
  onAddToCart: (productId: string) => void;
}

export function ProductGrid({ products, title, onAddToCart }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg" data-testid="text-no-products">
          No products found
        </p>
      </div>
    );
  }

  return (
    <section className="py-8">
      {title && (
        <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6" data-testid="text-grid-title">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
