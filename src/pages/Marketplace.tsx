import { Navigation } from "@/components/marketplace/Navigation";
import { PremiumHero } from "@/components/PremiumHero";
import { TopSellers } from "@/components/TopSellers";
import { NewArrivals } from "@/components/NewArrivals";

export const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PremiumHero />
      <TopSellers />
      <NewArrivals />
    </div>
  );
};
