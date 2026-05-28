import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";
import bgimage from "@assets/cpic.png";
//import bgimage from "@assets/coverpiclion.png";

import bgd from "@assets/bgd.jpg";
import Bga from "@assets/bga.jpg";
import slide from "@assets/cp.png";

export default function HeroSection() {
  return (
    <section className="pt-0 pb-16 relative min-h-screen overflow-hidden">

      {/* ========== ✅ Mobile Layout ========== */}
      <div className="md:hidden">
    <div className="md:hidden">
  <div className="w-full h-[300px] overflow-hidden"> {/* // container controls height */}
    <img
      src={bgimage}
      alt="IFS Family with Elohim Lion"
      className="
        w-full h-full 
        object-cover 
      object-[center_10%]  /* 👈 aligns image to the top */
      "
    />
  </div>
</div>


        <div className="px-4 py-6 translate-y-[5%]">
          <h1 
            className="text-[1.07rem] text-3xl font-bold text-gray-800 mb-4 font-serif" 
            style={{ textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}
          >
            Faith Meets Innovation. <span className="text-blue-600">Learning the Bible</span> Will Never Be the Same.
          </h1>
          <p 
            className="text-[1.07rem] text-base text-gray-700 mb-6 leading-relaxed" 
            style={{ textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}
          >
            IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
          </p>
          <div className="flex flex-col gap-3">
            <Button 
              size="default" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-[1.07rem] text-base px-6 py-3 rounded-full font-bold transform hover:scale-105"
            >
              <Rocket className="w-5 h-5 mr-2 text-white fill-current" />
              Try IBLU Now
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="border-2 border-purple-500 text-purple-600 bg-white/80 hover:bg-purple-500 hover:text-white transition-all duration-300 text-[1.07rem] text-base px-6 py-3 font-bold rounded-full transform hover:scale-105 shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Learn How It Works
            </Button>
          </div>
        </div>
      </div>

      {/* ========== ✅ Desktop Layout with Background Image ========== */}
      <div className="hidden md:flex items-center justify-start min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-no-repeat bg-contain bg-right pointer-events-none"
          style={{
            backgroundImage: `url(${slide})`,
            backgroundPosition: "100% center",
            backgroundSize: "60%"
          }}
        />

        {/* Text Content */}
        <div className="relative w-1/2 text-left space-y-6 pr-8 translate-y-[5%] z-10">
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight font-serif" 
            style={{ textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}
          >
            Faith Meets Innovation. <span className="text-blue-600">Learning the Bible</span> Will Never Be the Same.
          </h1>
          <p 
            className="text-[107%] text-lg text-gray-700 leading-relaxed" 
            style={{ textShadow: '1px 1px 2px rgba(255,255,255,0.8)' }}
          >
            IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="default" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-[107%] text-base px-6 py-3 rounded-full font-bold transform hover:scale-105"
            >
              <Rocket className="w-5 h-5 mr-2 text-white fill-current" />
              Try IBLU Now
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="border-2 border-purple-500 text-purple-600 bg-white/80 hover:bg-purple-500 hover:text-white transition-all duration-300 text-[107%] text-base px-6 py-3 font-bold rounded-full transform hover:scale-105 shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Learn How It Works
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}
