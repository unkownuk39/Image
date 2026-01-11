import { Link } from "wouter";
import {
  Zap,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CreditCard,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  "Quick Links": ["Home", "About Us", "Contact Us", "FAQs", "Blog"],
  "Categories": ["Gaming PCs", "Laptops", "Components", "Monitors", "Peripherals", "Accessories"],
  "Customer Service": ["My Account", "Order History", "Track Order", "Wishlist", "Returns & Refunds"],
  "Policies": ["Privacy Policy", "Terms & Conditions", "Shipping Policy", "Return Policy", "Warranty"],
};

const paymentMethods = ["Visa", "Mastercard", "RuPay", "UPI", "Paytm", "PhonePe", "NetBanking"];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4" data-testid="footer-logo">
              <div className="w-10 h-10 rounded-lg bg-gaming-gradient flex items-center justify-center">
                <Zap className="w-6 h-6 text-background" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold tracking-wide">
                  <span className="text-gradient">Gamerz</span>
                  <span className="text-foreground">Galaxy</span>
                </h2>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              India's trusted destination for gaming PCs, laptops, and computer components.
              Quality products at competitive prices.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+911234567890" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" data-testid="footer-phone">
                <Phone className="w-4 h-4" />
                +91 123 456 7890
              </a>
              <a href="mailto:support@gamerzgalaxy.in" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" data-testid="footer-email">
                <Mail className="w-4 h-4" />
                support@gamerzgalaxy.in
              </a>
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>123 Tech Park, Electronic City, Bangalore - 560100</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-ui font-bold text-sm mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
            <div className="max-w-md">
              <h3 className="font-display font-bold text-lg mb-2">Subscribe to Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get exclusive deals, new product alerts, and gaming news straight to your inbox.
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-muted/50 border-border/50"
                  data-testid="input-newsletter"
                />
                <Button className="bg-gaming-gradient hover:opacity-90 shrink-0" data-testid="button-subscribe">
                  Subscribe
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid={`social-${Icon.displayName?.toLowerCase() || i}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On orders above ₹999" },
            { icon: RotateCcw, title: "Easy Returns", desc: "7-day return policy" },
            { icon: ShieldCheck, title: "Genuine Products", desc: "100% authentic" },
            { icon: CreditCard, title: "Secure Payments", desc: "SSL encrypted" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-ui font-bold text-sm">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <p className="text-sm text-muted-foreground">
              © 2025 GamerzGalaxy. All rights reserved. GST: 29XXXXXX1234X1Z5
            </p>
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-2 py-1 bg-muted rounded text-xs font-medium"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}