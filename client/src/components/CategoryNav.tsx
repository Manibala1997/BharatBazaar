import { Link } from "wouter";
import { ElectricalDropdown } from "./ElectricalDropdown";
import type { Category } from "@shared/schema";

interface CategoryNavProps {
  categories: Category[];
}

export function CategoryNav({ categories }: CategoryNavProps) {
  return (
    <nav className="bg-card border-b overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 md:gap-4 py-3">
          {categories.map((category) => {
            if (category.slug === "electrical") {
              return <ElectricalDropdown key={category.id} categories={categories} />;
            }
            return (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <button
                  className="flex items-center gap-2 px-4 py-2 rounded-md hover-elevate whitespace-nowrap text-sm font-medium"
                  data-testid={`link-category-${category.slug}`}
                >
                  <img 
                    src={category.icon} 
                    alt={category.name}
                    className="w-5 h-5 object-cover rounded-full"
                  />
                  <span>{category.name}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
