import { Button } from "@/components/ui/button";
import heroImage from "@assets/WhatsApp Image 2025-06-27 at 14.16.58_1751017728645.jpeg";

export default function HeroSection() {
  return (
    <section 
      className="pt-24 pb-16 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center min-h-[500px]">
          <div className="text-center max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Faith Meets Innovation. <span className="text-blue-300">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200 shadow-lg text-lg px-8 py-4">
                Try IBLU Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white text-white hover:bg-white hover:text-black transition-colors duration-200 text-lg px-8 py-4"
              >
                Learn How It Works
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
