import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";
import heroImage from "@assets/SLIDER new-edted _1753266047037.png";

export function HeroSection2() {
  return (
    <section className="pt-0 pb-16 relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="IFS Family with Elohim Lion"
          className="w-full h-full object-cover object-left-center"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen pt-24">
          <div className="text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-2/5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight mb-4 font-serif" style={{textShadow: '2px 2px 4px rgba(255,255,255,0.8)'}}>
              Limited Time: <span className="text-purple-600">Early Access</span> to IBLUWORLD Premium
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 leading-relaxed" style={{textShadow: '1px 1px 2px rgba(255,255,255,0.8)'}}>
              Be among the first families to experience our revolutionary Bible learning platform. Join thousands of families already transforming their faith journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="default" className="bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 transition-all duration-300 shadow-lg text-sm px-6 py-3 rounded-full font-bold transform hover:scale-105">
                <Rocket className="w-4 h-4 mr-2 text-white fill-current" />
                Get Early Access
              </Button>
              <Button 
                variant="outline" 
                size="default" 
                className="border-2 border-cyan-500 text-cyan-600 bg-white/80 hover:bg-cyan-500 hover:text-white transition-all duration-300 text-sm px-6 py-3 font-bold rounded-full transform hover:scale-105 shadow-lg"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}