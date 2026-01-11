import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, ShoppingCart, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

const dealProduct = {
  id: 100,
  name: "ASUS ROG Strix G16 (2024) Gaming Laptop - Intel Core i9-14900HX, RTX 4070, 16GB DDR5, 1TB SSD, 16\" QHD+ 240Hz",
  brand: "ASUS",
  price: 159990,
  originalPrice: 219990,
  rating: 4.8,
  reviews: 312,
  image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop",
  sold: 78,
  total: 100,
  features: [
    "Intel Core i9-14900HX (24 Cores)",
    "NVIDIA RTX 4070 8GB",
    "16\" QHD+ 240Hz Display",
    "16GB DDR5 RAM",
    "1TB PCIe Gen4 SSD",
    "ROG Intelligent Cooling",
  ],
};

export function DealOfTheDay() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 8, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const discount = Math.round(
    ((dealProduct.originalPrice - dealProduct.price) / dealProduct.originalPrice) * 100
  );
  const soldPercentage = (dealProduct.sold / dealProduct.total) * 100;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-primary/10 border border-border p-6 md:p-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-destructive text-destructive-foreground font-ui font-bold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  DEAL OF THE DAY
                </Badge>
                <Badge variant="outline" className="font-ui font-bold text-primary border-primary">
                  -{discount}% OFF
                </Badge>
              </div>

              <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                {dealProduct.name}
              </h2>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(dealProduct.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{dealProduct.rating}</span>
                <span className="text-sm text-muted-foreground">({dealProduct.reviews} reviews)</span>
              </div>

              <div className="flex items-end gap-3 mb-6">
                <span className="font-display text-4xl md:text-5xl font-bold text-gradient">
                  ₹{dealProduct.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xl text-muted-foreground line-through mb-1">
                  ₹{dealProduct.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-green-500 font-ui font-bold mb-1">
                  Save ₹{(dealProduct.originalPrice - dealProduct.price).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-6">
                {dealProduct.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    <span className="text-destructive font-bold">{dealProduct.sold}</span> sold out of {dealProduct.total}
                  </span>
                  <span className="text-destructive font-ui font-bold">Hurry! Limited Stock</span>
                </div>
                <Progress value={soldPercentage} className="h-2" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Ends in:</span>
                <div className="flex items-center gap-2">
                  {[
                    { value: timeLeft.hours, label: "Hrs" },
                    { value: timeLeft.minutes, label: "Min" },
                    { value: timeLeft.seconds, label: "Sec" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <motion.div
                        key={item.value}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        className="w-14 h-14 rounded-lg bg-muted flex flex-col items-center justify-center"
                      >
                        <span className="font-display text-xl font-bold text-primary">
                          {String(item.value).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase">{item.label}</span>
                      </motion.div>
                      {i < 2 && <span className="text-2xl font-bold text-muted-foreground">:</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  size="lg"
                  className="bg-gaming-gradient hover:opacity-90 font-ui font-bold flex-1 sm:flex-none glow-gaming"
                  data-testid="button-deal-addtocart"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="font-ui font-bold" data-testid="button-deal-buynow">
                  Buy Now
                </Button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
              <img
                src={dealProduct.image}
                alt={dealProduct.name}
                className="relative w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}