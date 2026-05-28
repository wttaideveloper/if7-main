import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import FeaturedPlatform from "@/components/FeaturedPlatform";
import ProductsSection from "@/components/ProductsSection";
import WhyItWorks from "@/components/WhyItWorks";
import Testimonials from "@/components/Testimonials";
import JoinMovement from "@/components/JoinMovement";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
        <FeaturedPlatform />
        <ProductsSection showViewAllLink />
        <WhyItWorks />
        <Testimonials />
        <JoinMovement />
      </main>
      <Footer />
    </div>
  );
}
