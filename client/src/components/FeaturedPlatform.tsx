import { Button } from "@/components/ui/button";
import { GraduationCap, Heart, TrendingUp, Globe, ArrowRight, Smartphone, Headphones, Book, Users, Zap, Sparkles } from "lucide-react";
import featuredImage from "@assets/2ND SEC IMG_1751026002265.png";
import elohimImage1 from "@assets/WhatsApp Image 2025-06-22 at 16.48.32 (1)_1751174210570.jpeg";
import elohimImage2 from "@assets/WhatsApp Image 2025-06-22 at 16.48.32 (3)_1751174210571.jpeg";

export default function FeaturedPlatform() {
  const features = [
    {
      icon: Smartphone,
      title: "📱 Mobile Bible App",
      description: "Access lessons anywhere, anytime!",
      bgGradient: "from-blue-400 to-cyan-400"
    },
    {
      icon: Headphones,
      title: "🎧 Audio Devotionals",
      description: "Listen & learn with Elohim",
      bgGradient: "from-purple-400 to-pink-400"
    },
    {
      icon: Book,
      title: "📖 Weekly Themes",
      description: "Dive deep into Scripture topics",
      bgGradient: "from-yellow-400 to-orange-400"
    },
    {
      icon: Users,
      title: "👥 Community Connection",
      description: "Share & grow together",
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
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 transform hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-4">
            <Zap className="text-cyan-400 w-10 h-10 md:w-12 md:h-12 fill-current" />
            MEET <span className="text-yellow-300 text-shadow-lg">IBLU</span> 
            <Sparkles className="text-blue-300 w-10 h-10 md:w-12 md:h-12" />
          </h2>
          <p className="text-xl md:text-2xl text-cyan-100 max-w-4xl mx-auto leading-relaxed font-bold">
            Your Interactive Bible Learning Universe is here! Join millions of young believers on an epic spiritual adventure! 🌟
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="order-2 lg:order-1 relative group">
            <img 
              src={featuredImage} 
              alt="IBLU App with Elohim the Lion" 
              className="w-full h-auto rounded-2xl shadow-2xl transform hover:rotate-1 transition-transform duration-300" 
            />
            {/* Lion animation overlay */}
            <div className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none">
              <div className="w-full h-full rounded-full bg-yellow-400/20 animate-ping absolute"></div>
              <div className="w-full h-full rounded-full bg-orange-400/30 animate-bounce delay-300 absolute"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl animate-pulse">👑</span>
              </div>
            </div>
            {/* Floating hearts around the lion */}
            <div className="absolute bottom-10 right-8 animate-bounce delay-500">
              <span className="text-red-400 text-lg">❤️</span>
            </div>
            <div className="absolute bottom-16 right-16 animate-bounce delay-700">
              <span className="text-yellow-400 text-sm">✨</span>
            </div>
            <div className="absolute bottom-20 right-4 animate-bounce delay-1000">
              <span className="text-blue-400 text-lg">🙏</span>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <div className="text-center lg:text-left mb-8">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4 flex items-center justify-center lg:justify-start gap-4">
                <img src={elohimImage1} alt="Elohim Lion" className="w-12 h-12 rounded-full object-cover" />
                Meet Elohim, Your Spiritual Guide!
                <img src={elohimImage2} alt="Elohim Lion" className="w-12 h-12 rounded-full object-cover" />
              </h3>
              <p className="text-lg text-cyan-100 font-semibold">
                Learn with our friendly lion companion through interactive lessons, devotionals, and community activities!
              </p>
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
            <Button className="relative bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-black text-xl px-12 py-6 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-4 border-white">
              🎮 START YOUR ADVENTURE NOW! 🎮
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </div>
          <p className="text-cyan-100 mt-4 text-lg font-bold">
            Join over 1 million young believers worldwide! 🌍
          </p>
        </div>
      </div>
    </section>
  );
}
