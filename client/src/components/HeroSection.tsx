import { Button } from "@/components/ui/button";
import heroImage from "@assets/WhatsApp Image 2025-06-27 at 14.16.58_1751017728645.jpeg";

export default function HeroSection() {
  return (
    <section 
      className="pt-0 pb-16 bg-cover bg-center bg-no-repeat relative min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen pt-24">
          <div className="text-left max-w-lg" style={{width: '35%'}}>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
              Faith Meets Innovation. <span className="text-blue-300">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-base md:text-lg text-gray-200 mb-6 leading-relaxed">
              IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="default" className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200 shadow-lg text-sm px-6 py-3">
                Try IBLU Now
              </Button>
              <Button 
                variant="outline" 
                size="default" 
                className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors duration-200 text-sm px-6 py-3 font-medium"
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
