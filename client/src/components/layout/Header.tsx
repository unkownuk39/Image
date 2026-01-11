import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Package,
  ChevronDown,
  Menu,
  X,
  Cpu,
  Monitor,
  Laptop,
  Gamepad2,
  Headphones,
  HardDrive,
  Zap,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const megaMenuCategories = [
  {
    name: "Components",
    icon: Cpu,
    items: ["Processors", "Graphics Cards", "Motherboards", "RAM", "Storage", "Power Supply", "Cabinets", "Cooling"],
  },
  {
    name: "Laptops",
    icon: Laptop,
    items: ["Gaming Laptops", "Business Laptops", "Creator Laptops", "Budget Laptops", "Premium Laptops"],
  },
  {
    name: "Gaming PCs",
    icon: Gamepad2,
    items: ["Pre-built Gaming PCs", "Custom Build", "Entry Level", "Mid Range", "High End", "Extreme"],
  },
  {
    name: "Monitors",
    icon: Monitor,
    items: ["Gaming Monitors", "4K Monitors", "Ultrawide", "Curved", "Professional", "Budget"],
  },
  {
    name: "Peripherals",
    icon: Headphones,
    items: ["Keyboards", "Mouse", "Headsets", "Webcams", "Controllers", "Mousepads"],
  },
  {
    name: "Storage",
    icon: HardDrive,
    items: ["SSD", "NVMe", "HDD", "External Drives", "Memory Cards", "USB Drives"],
  },
];

const brands = ["NVIDIA", "AMD", "Intel", "ASUS", "MSI", "Gigabyte", "Corsair", "Logitech", "Razer", "Samsung"];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(3);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-card/80 backdrop-blur-xl border-b border-border/50">
        <div className="bg-primary/10 border-b border-primary/20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-9 text-sm">
              <div className="hidden md:flex items-center gap-6">
                <a href="tel:+911234567890" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 123 456 7890</span>
                </a>
                <a href="#" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors" data-testid="link-location">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Store Locator</span>
                </a>
              </div>
              <div className="flex items-center gap-4 ml-auto">
                <a href="#" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors" data-testid="link-track-order">
                  <Package className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Track Order</span>
                </a>
                <a href="#" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors" data-testid="link-login">
                  <User className="w-3.5 h-3.5" />
                  <span>Login / Register</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center gap-2 shrink-0" data-testid="link-logo">
              <div className="w-10 h-10 rounded-lg bg-gaming-gradient flex items-center justify-center">
                <Zap className="w-6 h-6 text-background" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display text-xl font-bold tracking-wide">
                  <span className="text-gradient">Gamerz</span>
                  <span className="text-foreground">Galaxy</span>
                </h1>
              </div>
            </Link>

            <div className="flex-1 max-w-2xl hidden md:block">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for products, brands and more..."
                  className="pl-12 pr-4 h-11 bg-muted/50 border-border/50 focus:border-primary focus:ring-primary/20 rounded-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative hover:bg-muted" data-testid="button-wishlist">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative hover:bg-muted" data-testid="button-cart">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-primary text-primary-foreground text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-muted"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        <nav className="hidden md:block border-t border-border/30">
          <div className="container mx-auto px-4">
            <ul className="flex items-center gap-1 h-12">
              <li
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => {
                  setIsMegaMenuOpen(false);
                  setActiveCategory(null);
                }}
              >
                <button
                  className="flex items-center gap-1.5 px-4 py-2 font-ui font-semibold text-sm hover:text-primary transition-colors"
                  data-testid="button-all-categories"
                >
                  <Menu className="w-4 h-4" />
                  All Categories
                  <ChevronDown className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-[800px] bg-card border border-border rounded-xl shadow-xl overflow-hidden"
                    >
                      <div className="flex">
                        <div className="w-56 bg-muted/50 p-3 space-y-1">
                          {megaMenuCategories.map((cat) => (
                            <button
                              key={cat.name}
                              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-all ${
                                activeCategory === cat.name
                                  ? "bg-primary text-primary-foreground"
                                  : "hover:bg-muted text-foreground"
                              }`}
                              onMouseEnter={() => setActiveCategory(cat.name)}
                              data-testid={`menu-category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              <cat.icon className="w-4 h-4" />
                              {cat.name}
                              <ChevronDown className="w-4 h-4 ml-auto -rotate-90" />
                            </button>
                          ))}
                        </div>
                        <div className="flex-1 p-6">
                          {activeCategory ? (
                            <div>
                              <h3 className="font-display font-bold text-lg mb-4 text-gradient">
                                {activeCategory}
                              </h3>
                              <div className="grid grid-cols-2 gap-2">
                                {megaMenuCategories
                                  .find((c) => c.name === activeCategory)
                                  ?.items.map((item) => (
                                    <a
                                      key={item}
                                      href="#"
                                      className="px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
                                      data-testid={`menu-item-${item.toLowerCase().replace(/\s+/g, '-')}`}
                                    >
                                      {item}
                                    </a>
                                  ))}
                              </div>
                            </div>
                          ) : (
                            <div>
                              <h3 className="font-display font-bold text-lg mb-4">Popular Brands</h3>
                              <div className="flex flex-wrap gap-2">
                                {brands.map((brand) => (
                                  <a
                                    key={brand}
                                    href="#"
                                    className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                                    data-testid={`menu-brand-${brand.toLowerCase()}`}
                                  >
                                    {brand}
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {["Gaming PCs", "Laptops", "Components", "Monitors", "Peripherals", "Deals"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className={`px-4 py-2 font-ui font-semibold text-sm transition-colors ${
                      item === "Deals" ? "text-accent hover:text-accent/80" : "hover:text-primary"
                    }`}
                    data-testid={`nav-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                    {item === "Deals" && (
                      <span className="ml-1.5 px-1.5 py-0.5 bg-accent text-accent-foreground text-[10px] font-bold rounded">
                        HOT
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-12 pr-4 h-11 bg-muted/50 rounded-full"
                  data-testid="input-search-mobile"
                />
              </div>
              <div className="space-y-1">
                {megaMenuCategories.map((cat) => (
                  <a
                    key={cat.name}
                    href="#"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                    data-testid={`mobile-menu-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <cat.icon className="w-5 h-5 text-primary" />
                    <span className="font-ui font-semibold">{cat.name}</span>
                  </a>
                ))}
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-accent"
                  data-testid="mobile-menu-deals"
                >
                  <Zap className="w-5 h-5" />
                  <span className="font-ui font-semibold">Deals</span>
                  <Badge className="ml-auto bg-accent text-accent-foreground">HOT</Badge>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}