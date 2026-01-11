import { motion } from "framer-motion";

const brands = [
  { name: "NVIDIA", logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/21/Nvidia_logo.svg/200px-Nvidia_logo.svg.png" },
  { name: "AMD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/AMD_Logo.svg/200px-AMD_Logo.svg.png" },
  { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Intel_logo_%282006-2020%29.svg/200px-Intel_logo_%282006-2020%29.svg.png" },
  { name: "ASUS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/ASUS_Logo.svg/200px-ASUS_Logo.svg.png" },
  { name: "MSI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/MSI_Logo.svg/200px-MSI_Logo.svg.png" },
  { name: "Gigabyte", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Gigabyte_Technology_logo_20080107.svg/200px-Gigabyte_Technology_logo_20080107.svg.png" },
  { name: "Corsair", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Corsair_logo.svg/200px-Corsair_logo.svg.png" },
  { name: "Logitech", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Logitech_logo.svg/200px-Logitech_logo.svg.png" },
];

export function BrandShowcase() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Trusted <span className="text-gradient">Brands</span>
          </h2>
          <p className="text-muted-foreground">We partner with the world's leading tech brands</p>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-12"
            animate={{ x: [0, -1200] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {[...brands, ...brands, ...brands].map((brand, index) => (
              <a
                key={`${brand.name}-${index}`}
                href="#"
                className="flex items-center justify-center min-w-[150px] h-20 px-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all grayscale hover:grayscale-0 opacity-60 hover:opacity-100"
                data-testid={`brand-${brand.name.toLowerCase()}-${index}`}
              >
                <div className="font-display text-xl font-bold text-foreground">
                  {brand.name}
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}