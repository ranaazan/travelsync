import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import {
  PopularDestinations, FeaturedPackages, WhyChooseUs, Stats, Reviews, Newsletter, Footer,
} from "@/components/landing/sections";
import { CostCalculator } from "@/components/planner/cost-calculator";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PopularDestinations />
      <FeaturedPackages />
      <CostCalculator />
      <WhyChooseUs />
      <Stats />
      <Reviews />
      <Newsletter />
      <Footer />
    </main>
  );
}
