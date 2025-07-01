import { Play, Settings, Gamepad2, Users, Star, Heart, BookOpen, Zap, Sparkles } from "lucide-react";

import missionImage from "@assets/BG_1751177283247.png";
import boy1Image from "@assets/BOY 1_1751177312599.png";
import boy2Image from "@assets/BOY 2_1751177312600.png";
import girlImage from "@assets/GIRL_1751177312601.png";
import lionImage from "@assets/LION 1_1751181047999.png";

export default function MissionSection() {
  const features = [
    {
      icon: Play,
      text: "Animate the stories of the Bible",
      color: "text-blue-500"
    },
    {
      icon: Settings,
      text: "Personalize learning for kids and adults",
      color: "text-purple-500"
    },
    {
      icon: Gamepad2,
      text: "Use gamification to inspire daily study",
      color: "text-cyan-500"
    },
    {
      icon: Users,
      text: "Build community among believers",
      color: "text-blue-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            WHAT WE DO: <span className="text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text">The IFS Mission</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8 font-medium">
            Interactive Faith Solutions LLC (IFS) is a faith-motivated educational technology company dedicated to revolutionizing how people and families interact with Scripture through immersive, interactive, and customized learning experiences based on biblical truth.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-stretch mb-12 rounded-2xl shadow-2xl overflow-hidden">
          <div className="w-full md:w-1/2 p-8 bg-white flex items-center justify-center relative">
            <img 
              src={missionImage} 
              alt="IFS Mission - Interactive Bible Learning" 
              className="w-4/5 h-auto object-contain" 
            />
            
            {/* Animated characters at four corners */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Boy 1 with VR - Top Left Corner - Gentle Bounce Animation */}
              <div className="absolute hidden lg:block" style={{ 
                width: '200px',
                height: '200px',
                top: '20px',
                left: '20px',
                animation: 'gentle-bounce 3s ease-in-out infinite'
              }}>
                <img 
                  src={boy1Image} 
                  alt="Boy with VR" 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Boy 2 with laptop - Top Right Corner - Simple Jump */}
              <div className="absolute hidden lg:block" style={{ 
                width: '200px',
                height: '200px',
                top: '20px',
                right: '20px',
                animation: 'simple-jump 2.5s ease-in-out infinite'
              }}>
                <img 
                  src={boy2Image} 
                  alt="Boy with laptop" 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Girl with headphones - Bottom Left Corner - Gentle Sway */}
              <div className="absolute hidden lg:block" style={{ 
                width: '200px',
                height: '200px',
                bottom: '20px',
                left: '20px',
                animation: 'swing 4s ease-in-out infinite'
              }}>
                <img 
                  src={girlImage} 
                  alt="Girl with headphones" 
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Lion Elohim - Bottom Right Corner - Jump Animation */}
              <div className="absolute hidden lg:block" style={{ 
                width: '200px',
                height: '200px',
                bottom: '20px',
                right: '20px',
                animation: 'jump 2.8s ease-in-out infinite'
              }}>
                <img 
                  src={lionImage} 
                  alt="Elohim the Lion" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 bg-gradient-to-br from-white to-blue-50 p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-8">
              We design tools that:
            </h3>
            <ul className="space-y-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <li key={index} className="flex items-start p-3 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <div className="p-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 mr-4 flex-shrink-0">
                      <IconComponent className={`${feature.color} w-6 h-6`} />
                    </div>
                    <span className="text-gray-700 text-lg font-medium pt-2">{feature.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl border-4 border-yellow-300 relative overflow-hidden">
          <blockquote className="text-xl md:text-2xl font-bold leading-relaxed relative z-10">
            "We believe everyone deserves a dynamic, meaningful relationship with God—powered by the best in education, animation, and AI!"
          </blockquote>
        </div>
      </div>
    </section>
  );
}
