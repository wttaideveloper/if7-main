import { HeroSection2 } from "@/components/HeroSection2";
import { SpecialOfferSection } from "@/components/SpecialOfferSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CallToActionSection } from "@/components/CallToActionSection";

export default function Landing2() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection2 />
      <SpecialOfferSection />
      <TestimonialsSection />
      <CallToActionSection />
    </div>
  );
}