import { Button } from "@/components/ui/button";
import { GraduationCap, Heart, TrendingUp, Globe, ArrowRight, Smartphone, Headphones, Book, Users, Zap, Sparkles } from "lucide-react";
import featuredImage from "@assets/UI IMAGE BG FINAL_1751197245330.png";
import elohimLion from "@assets/LION 2_1751185167822.png";
import vectorCircle1 from "@assets/VECTOR CIRCLE 1_1751185167823.png";
import vectorCircle2 from "@assets/VECTOR CIRCLE 2_1751185167823.png";
import vectorCircle3 from "@assets/VECTOR CIRCLE 3_1751185167823.png";
import elohimImage1 from "@assets/WhatsApp Image 2025-06-22 at 16.48.32 (1)_1751174210570.jpeg";
import elohimImage2 from "@assets/WhatsApp Image 2025-06-22 at 16.48.32 (3)_1751174210571.jpeg";

export default function FeaturedPlatform() {
  const features = [
    {
      icon: GraduationCap,
      title: "Learn from animated Bible guides",
      description: "Interactive lessons with engaging characters",
      bgGradient: "from-blue-400 to-cyan-400"
    },
    {
      icon: Heart,
      title: "Walk with Elohim the Lion, your spiritual companion",
      description: "Guided spiritual journey with your faithful companion",
      bgGradient: "from-purple-400 to-pink-400"
    },
    {
      icon: TrendingUp,
      title: "Track growth through spiritual achievements",
      description: "Monitor your progress and celebrate milestones",
      bgGradient: "from-yellow-400 to-orange-400"
    },
    {
      icon: Globe,
      title: "Join a global learning community",
      description: "Connect with believers worldwide on their faith journey",
      bgGradient: "from-green-400 to-teal-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 relative overflow-hidden">
      {/* Funky background elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute top-32 right-20 w-16 h-16 bg-pink-300 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-300 rounded-full opacity-20 animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-32 right-10 w-12 h-12 bg-orange-300 rounded-full opacity-20 animate-pulse" style={{animationDelay: '0.5s'}}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 transform hover:scale-105 transition-transform duration-300 text-center">
            FEATURED PLATFORM: <span className="text-yellow-300 text-shadow-lg">IBLU</span>
          </h2>
          <p className="text-xl md:text-2xl text-cyan-100 max-w-4xl mx-auto leading-relaxed font-bold">
            Interactive Bible Learning University — a groundbreaking virtual platform developed to be fun, convenient, and fruitful for people of all ages. Children exploring first Bible stories, adults deepening theological understanding.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="order-2 lg:order-1 relative group">
            {/* Main UI Background with exact positioning from reference */}
            <div className="relative w-full h-[60vh] sm:h-[70vh] lg:h-screen lg:max-h-[80vh] overflow-hidden">
              <img 
                src={featuredImage} 
                alt="IBLU App Interface" 
                className="w-full h-full object-contain transform hover:rotate-1 transition-transform duration-300" 
                style={{backgroundColor: 'transparent'}}
              />
              
              {/* Blue circle - upper left inside phone */}
              <img 
                src={vectorCircle2}
                alt="Blue Circle"
                className="absolute top-[40%] left-[25%] w-[60px] h-[60px] opacity-90 float-animation"
                style={{animationDelay: '1s'}}
              />
              
              {/* Purple circle - upper right inside phone */}
              <img 
                src={vectorCircle1}
                alt="Purple Circle"
                className="absolute top-[35%] right-[15%] w-[100px] h-[100px] opacity-85 float-animation"
                style={{animationDelay: '0s'}}
              />
              
              {/* Large purple circle - bottom left of phone */}
              <img 
                src={vectorCircle1}
                alt="Large Purple Circle"
                className="absolute bottom-[10%] left-[20%] w-[100px] h-[100px] opacity-75 float-animation"
                style={{animationDelay: '2s'}}
              />
              
              {/* Small purple dots scattered - matching reference positions */}
              <div className="absolute top-[32%] right-[25%] w-2 h-2 bg-purple-500 rounded-full animate-pulse opacity-80"></div>
              <div className="absolute top-[38%] right-[30%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce opacity-70" style={{animationDelay: '1.5s'}}></div>
              <div className="absolute top-[42%] left-[25%] w-1.5 h-1.5 bg-purple-300 rounded-full animate-pulse opacity-60" style={{animationDelay: '2.5s'}}></div>
              
              {/* Elohim Lion positioned exactly as in reference image - 60% of screen height */}
              <div className="absolute bottom-[-10%] right-[-2%] lg:right-[-8%] w-[50%] lg:w-[60%] h-[50%] lg:h-[60%] z-30">
                <img 
                  src={elohimLion}
                  alt="Elohim the Lion"
                  className="w-full h-full object-contain elohim-jump-across"
                  style={{animationDelay: '0.5s'}}
                />
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <div className="text-center lg:text-left mb-8">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                Meet Elohim, Your Spiritual Guide!
              </h3>

            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-rotate-1 border border-white/20">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.bgGradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                      <IconComponent className="text-white w-8 h-8" />
                    </div>
                    <h4 className="font-black text-gray-800 text-lg mb-2">{feature.title}</h4>
                    <p className="text-gray-600 font-semibold text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="inline-block relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full blur opacity-70 animate-pulse"></div>
            <Button className="relative bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-black text-sm sm:text-lg md:text-xl px-4 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-2 sm:border-4 border-white">
              <span className="hidden sm:inline">START YOUR ADVENTURE NOW!</span>
              <span className="sm:hidden">START ADVENTURE!</span>
              <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
            </Button>
          </div>
          <p className="text-cyan-100 mt-4 text-lg font-bold">
            Join over 1 million young believers worldwide!
          </p>
        </div>
      </div>
    </section>
  );
}
