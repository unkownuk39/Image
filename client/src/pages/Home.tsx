import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryCards } from "@/components/home/CategoryCards";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { DealOfTheDay } from "@/components/home/DealOfTheDay";
import { NewArrivals } from "@/components/home/NewArrivals";
import { GamingZone } from "@/components/home/GamingZone";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { TrustBadges } from "@/components/home/TrustBadges";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <CategoryCards />
        <FeaturedProducts />
        <DealOfTheDay />
        <NewArrivals />
        <GamingZone />
        <BrandShowcase />
        <TrustBadges />
      </main>
      <Footer />
    </div>
  );
}