import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";
import heroImage from "@assets/SLIDER new_1753189940886.png";

export default function HeroSection() {
  return (
    <section className="pt-0 pb-16 relative min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen pt-24">
          {/* Text Content - Left 55% */}
          <div className="w-full lg:w-[55%] text-left pr-0 lg:pr-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight mb-4 font-serif">
              Faith Meets Innovation. <span className="text-blue-600">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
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

          {/* Characters Image - Right 45% */}
          <div className="hidden lg:block w-[45%] relative">
            <div 
              className="w-full h-[500px] bg-contain bg-right bg-no-repeat"
              style={{
                backgroundImage: `url(${heroImage})`,
                backgroundPosition: 'right center'
              }}
            />
          </div>
        </div>

        {/* Mobile Characters Image */}
        <div className="lg:hidden mt-8">
          <div 
            className="w-full h-[300px] bg-contain bg-right bg-no-repeat"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundPosition: 'right center'
            }}
          />
        </div>
      </div>
    </section>
  );
}
