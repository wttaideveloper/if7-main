import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";
import heroImage from "@assets/SLIDER new (1)_1753262508225.png";

export default function HeroSection() {
  return (
    <section className="pt-0 pb-16 relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-white">
        <img 
          src={heroImage} 
          alt="IFS Family with Elohim Lion"
          className="h-full object-contain object-left"
          style={{ width: '85%' }}
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen pt-24">
          <div className="text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-2/5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight mb-4 font-serif" style={{textShadow: '2px 2px 4px rgba(255,255,255,0.8)'}}>
              Faith Meets Innovation. <span className="text-blue-600">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 leading-relaxed" style={{textShadow: '1px 1px 2px rgba(255,255,255,0.8)'}}>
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
                className="border-2 border-purple-500 text-purple-600 bg-white/80 hover:bg-purple-500 hover:text-white transition-all duration-300 text-sm px-6 py-3 font-bold rounded-full transform hover:scale-105 shadow-lg"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Learn How It Works
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
