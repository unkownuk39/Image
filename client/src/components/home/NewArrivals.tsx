import { ProductCard, type Product } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const newProducts: Product[] = [
  {
    id: 201,
    name: "Intel Core i9-14900K 24-Core Desktop Processor",
    brand: "Intel",
    price: 58999,
    originalPrice: 64999,
    rating: 5,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
    badge: "NEW",
    inStock: true,
    emi: "₹4,916/mo",
  },
  {
    id: 202,
    name: "AMD Radeon RX 7900 XTX 24GB Graphics Card",
    brand: "AMD",
    price: 94999,
    originalPrice: 104999,
    rating: 5,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=400&fit=crop",
    badge: "NEW",
    inStock: true,
    emi: "₹7,916/mo",
  },
  {
    id: 203,
    name: "Razer DeathAdder V3 Pro Wireless Gaming Mouse",
    brand: "Razer",
    price: 14999,
    originalPrice: 16999,
    rating: 5,
    reviews: 123,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    badge: "NEW",
    inStock: true,
  },
  {
    id: 204,
    name: "LG UltraGear 27GP95R 27\" 4K 160Hz Gaming Monitor",
    brand: "LG",
    price: 69999,
    originalPrice: 79999,
    rating: 4,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
    badge: "NEW",
    inStock: true,
    emi: "₹5,833/mo",
  },
];

export function NewArrivals() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                New <span className="text-gradient">Arrivals</span>
              </h2>
              <p className="text-muted-foreground text-sm">Fresh stock just landed</p>
            </div>
          </div>
          <Button variant="outline" className="hidden sm:flex items-center gap-2" data-testid="button-view-all-new">
            View All
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}