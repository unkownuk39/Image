import { motion } from "framer-motion";
import { Gamepad2, Monitor, Cpu, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const gamingCategories = [
  {
    title: "Pre-Built Gaming PCs",
    description: "Ready to play out of the box",
    icon: Gamepad2,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop",
    items: "25+ Configurations",
    gradient: "from-cyan-500/80 to-blue-600/80",
  },
  {
    title: "Custom Build Service",
    description: "Build your dream PC",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop",
    items: "Free Assembly",
    gradient: "from-purple-500/80 to-pink-600/80",
  },
  {
    title: "Gaming Monitors",
    description: "High refresh rate displays",
    icon: Monitor,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
    items: "4K & QHD Options",
    gradient: "from-green-500/80 to-emerald-600/80",
  },
  {
    title: "RGB Accessories",
    description: "Light up your setup",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=400&h=300&fit=crop",
    items: "500+ Products",
    gradient: "from-orange-500/80 to-red-600/80",
  },
];

export function GamingZone() {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4"
          >
            <Gamepad2 className="w-5 h-5 text-primary" />
            <span className="font-ui font-bold text-sm text-primary">GAMING ZONE</span>
          </motion.div>
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-2">
            Level Up Your <span className="text-gradient">Gaming Setup</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're a casual gamer or a pro esports player, we have everything you need to dominate
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gamingCategories.map((category, index) => (
            <motion.a
              key={category.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5]"
              data-testid={`gaming-zone-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-1">{category.title}</h3>
                <p className="text-white/80 text-sm mb-2">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-ui font-bold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    {category.items}
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            size="lg"
            className="bg-gaming-gradient hover:opacity-90 font-ui font-bold glow-gaming"
            data-testid="button-explore-gaming"
          >
            <Gamepad2 className="w-5 h-5 mr-2" />
            Explore Gaming Collection
          </Button>
        </div>
      </div>
    </section>
  );
}