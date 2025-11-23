import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import electronicsHero from "@assets/generated_images/electronics_sale_hero_banner.png";
import fashionHero from "@assets/generated_images/fashion_collection_hero_banner.png";
import homeKitchenHero from "@assets/generated_images/home_and_kitchen_hero_banner.png";
import bookSaleHero from "@assets/generated_images/book_sale_hero_banner.png";
import festiveHero from "@assets/generated_images/festive_offers_hero_banner.png";

const banners = [
  { id: 1, image: electronicsHero, alt: "Electronics Sale" },
  { id: 2, image: fashionHero, alt: "Fashion Collection" },
  { id: 3, image: homeKitchenHero, alt: "Home & Kitchen" },
  { id: 4, image: bookSaleHero, alt: "Book Sale" },
  { id: 5, image: festiveHero, alt: "Festive Offers" },
];

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="relative w-full bg-card overflow-hidden group" data-testid="hero-carousel">
      {/* Carousel images */}
      <div className="relative aspect-[16/7] md:aspect-[16/6]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={banner.image}
              alt={banner.alt}
              className="w-full h-full object-cover"
              data-testid={`carousel-image-${index}`}
            />
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm"
        onClick={goToPrevious}
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm"
        onClick={goToNext}
        data-testid="button-carousel-next"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? "bg-primary w-6"
                : "bg-background/60 hover-elevate"
            }`}
            data-testid={`carousel-indicator-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
