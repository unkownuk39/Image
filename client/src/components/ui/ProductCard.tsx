import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, Eye, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  inStock: boolean;
  emi?: string;
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-card rounded-xl border border-border overflow-hidden card-glow"
      data-testid={`product-card-${product.id}`}
    >
      {product.badge && (
        <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground font-ui font-bold">
          {product.badge}
        </Badge>
      )}
      {discount > 0 && (
        <Badge className="absolute top-3 right-3 z-10 bg-accent text-accent-foreground font-ui font-bold">
          -{discount}%
        </Badge>
      )}

      <div className="relative aspect-square bg-muted/30 p-4 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            data-testid={`button-quickview-${product.id}`}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            className="rounded-full bg-gaming-gradient hover:opacity-90"
            data-testid={`button-addtocart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-xs text-primary font-ui font-semibold mb-1">{product.brand}</p>
        <h3 className="font-medium text-sm mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-muted text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex items-end gap-2 mb-3">
          <span className="font-display font-bold text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {product.emi && (
          <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
            <Zap className="w-3 h-3 text-primary" />
            EMI from {product.emi}
          </p>
        )}

        <div className="flex items-center justify-between">
          <span
            className={`text-xs font-ui font-semibold ${
              product.inStock ? "text-green-500" : "text-destructive"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
          <Button
            size="sm"
            variant="outline"
            className="h-8 text-xs font-ui font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary"
            disabled={!product.inStock}
            data-testid={`button-buynow-${product.id}`}
          >
            Buy Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}