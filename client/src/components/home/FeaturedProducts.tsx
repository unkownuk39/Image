import { ProductCard, type Product } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "NVIDIA GeForce RTX 4090 Founders Edition 24GB GDDR6X",
    brand: "NVIDIA",
    price: 159990,
    originalPrice: 175990,
    rating: 5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=400&fit=crop",
    badge: "BESTSELLER",
    inStock: true,
    emi: "₹13,333/mo",
  },
  {
    id: 2,
    name: "AMD Ryzen 9 7950X3D 16-Core 32-Thread Processor",
    brand: "AMD",
    price: 54999,
    originalPrice: 62999,
    rating: 5,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop",
    badge: "NEW",
    inStock: true,
    emi: "₹4,583/mo",
  },
  {
    id: 3,
    name: "ASUS ROG Strix Z790-E Gaming WiFi Motherboard",
    brand: "ASUS",
    price: 49990,
    originalPrice: 54990,
    rating: 4,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop",
    inStock: true,
    emi: "₹4,166/mo",
  },
  {
    id: 4,
    name: "Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz RAM",
    brand: "Corsair",
    price: 12499,
    originalPrice: 15999,
    rating: 5,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=400&h=400&fit=crop",
    badge: "HOT DEAL",
    inStock: true,
  },
  {
    id: 5,
    name: "Samsung 990 PRO 2TB NVMe M.2 SSD Gen4",
    brand: "Samsung",
    price: 16999,
    originalPrice: 21999,
    rating: 5,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop",
    inStock: true,
    emi: "₹1,416/mo",
  },
  {
    id: 6,
    name: "Corsair RM1000x 1000W 80+ Gold Fully Modular PSU",
    brand: "Corsair",
    price: 14999,
    originalPrice: 17999,
    rating: 5,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    inStock: true,
  },
  {
    id: 7,
    name: "NZXT Kraken X73 RGB 360mm AIO Liquid Cooler",
    brand: "NZXT",
    price: 22999,
    originalPrice: 26999,
    rating: 4,
    reviews: 72,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
    inStock: false,
  },
  {
    id: 8,
    name: "Lian Li O11 Dynamic EVO XL Full Tower Case",
    brand: "Lian Li",
    price: 19999,
    originalPrice: 23999,
    rating: 5,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=400&fit=crop",
    badge: "TRENDING",
    inStock: true,
    emi: "₹1,666/mo",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              Featured <span className="text-gradient">Products</span>
            </h2>
            <p className="text-muted-foreground">Top picks from our collection</p>
          </div>
          <Button variant="outline" className="hidden sm:flex items-center gap-2" data-testid="button-view-all-featured">
            View All
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" className="w-full" data-testid="button-view-all-featured-mobile">
            View All Products
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}