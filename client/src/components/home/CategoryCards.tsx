import { motion } from "framer-motion";
import {
  Cpu,
  Monitor,
  Laptop,
  Gamepad2,
  Headphones,
  HardDrive,
  Keyboard,
  Mouse,
} from "lucide-react";

const categories = [
  { name: "Processors", icon: Cpu, color: "from-blue-500 to-cyan-400", count: "120+ Products" },
  { name: "Graphics Cards", icon: Monitor, color: "from-green-500 to-emerald-400", count: "85+ Products" },
  { name: "Gaming Laptops", icon: Laptop, color: "from-purple-500 to-pink-400", count: "60+ Products" },
  { name: "Gaming PCs", icon: Gamepad2, color: "from-red-500 to-orange-400", count: "40+ Products" },
  { name: "Storage", icon: HardDrive, color: "from-yellow-500 to-amber-400", count: "150+ Products" },
  { name: "Keyboards", icon: Keyboard, color: "from-indigo-500 to-violet-400", count: "90+ Products" },
  { name: "Mouse", icon: Mouse, color: "from-pink-500 to-rose-400", count: "70+ Products" },
  { name: "Headsets", icon: Headphones, color: "from-teal-500 to-cyan-400", count: "55+ Products" },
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

export function CategoryCards() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Shop by <span className="text-gradient">Category</span>
          </h2>
          <p className="text-muted-foreground">Find exactly what you need for your build</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {categories.map((category) => (
            <motion.a
              key={category.name}
              href="#"
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-card rounded-xl p-4 border border-border hover:border-primary/50 transition-all card-glow overflow-hidden"
              data-testid={`category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="relative flex flex-col items-center text-center">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-ui font-bold text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-muted-foreground">{category.count}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}