import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import FeaturedMenuPreview from "@/components/FeaturedMenuPreview";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="site-shell">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <FeaturedMenuPreview />
      <LocationSection />
      <Footer />
    </main>
  );
}
