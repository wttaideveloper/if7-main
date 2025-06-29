import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";
import heroImage from "@assets/SLIDER 1 WITHOUT TEXT BRIGHT_1751200048276.jpg";

export default function HeroSection() {
  return (
    <section 
      className="pt-0 pb-16 bg-cover bg-center bg-no-repeat relative min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >
      {/* Left side gradient overlay for uniform background */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen pt-24">
          <div className="text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-2/5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 font-serif" style={{textShadow: 'none'}}>
              Faith Meets Innovation. <span className="text-cyan-300">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 leading-relaxed" style={{textShadow: 'none'}}>
              IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="default" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-sm px-6 py-3 rounded-full font-bold transform hover:scale-105">
                <Rocket className="w-4 h-4 mr-2 text-white fill-current" />
                Try IBLU Now
              </Button>
              <Button 
                variant="outline" 
                size="default" 
                className="border-2 border-cyan-400 text-cyan-300 bg-transparent hover:bg-cyan-400 hover:text-blue-800 transition-all duration-300 text-sm px-6 py-3 font-bold rounded-full transform hover:scale-105 shadow-lg"
              >
                <Sparkles className="w-4 h-4 mr-2 text-cyan-300" />
                Learn How It Works
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
