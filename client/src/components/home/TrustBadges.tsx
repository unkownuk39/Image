import { motion } from "framer-motion";
import { ShieldCheck, Truck, FileText, CreditCard, Headphones, Award } from "lucide-react";

const badges = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Products",
    description: "All products are sourced directly from authorized distributors",
  },
  {
    icon: FileText,
    title: "GST Invoice",
    description: "Get proper GST invoice with every purchase for tax benefits",
  },
  {
    icon: Truck,
    title: "Pan India Delivery",
    description: "Fast and reliable delivery across all pin codes in India",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "SSL encrypted checkout with multiple payment options",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Dedicated gaming experts to help with your queries",
  },
  {
    icon: Award,
    title: "Warranty Assured",
    description: "Complete manufacturer warranty on all products",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function TrustBadges() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Why Choose <span className="text-gradient">GamerzGalaxy</span>?
          </h2>
          <p className="text-muted-foreground">Your trusted partner for gaming hardware in India</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {badges.map((badge) => (
            <motion.div
              key={badge.title}
              variants={item}
              className="group text-center p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all card-glow"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                <badge.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-ui font-bold text-sm mb-2">{badge.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{badge.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}