import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronDown } from "lucide-react";
import type { Product } from "@shared/schema";

interface ElectricalDropdownProps {
  categories: Array<{ id: string; name: string; slug: string; icon: string }>;
}

export function ElectricalDropdown({ categories }: ElectricalDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Fetch products
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter electrical products
  const electricalProducts = products.filter((p) => p.categoryId === "electrical");

  const electricalCategory = categories.find((c) => c.slug === "electrical");

  if (!electricalCategory) {
    return null;
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md hover-elevate whitespace-nowrap text-sm font-medium"
          data-testid="button-electrical-dropdown"
        >
          <img 
            src={electricalCategory.icon} 
            alt={electricalCategory.name}
            className="w-5 h-5 object-cover rounded-full"
          />
          <span>{electricalCategory.name}</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-full max-w-6xl p-6" align="start">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {electricalProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <button
                className="flex flex-col items-center gap-2 p-3 rounded-lg hover-elevate active-elevate-2 group h-full"
                onClick={() => setIsOpen(false)}
                data-testid={`link-electrical-product-${product.id}`}
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <span className="text-xs font-medium text-center line-clamp-2">
                  {product.name}
                </span>
                <span className="text-sm font-bold text-primary">₹{product.price}</span>
              </button>
            </Link>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
