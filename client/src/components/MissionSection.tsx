import { Play, Settings, Gamepad2, Users } from "lucide-react";

import missionImage from "@assets/WhatsApp Image 2025-06-27 at 13.49.06_1751018967346.jpeg";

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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            🌟 WHAT WE DO: <span className="text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text">The IFS Mission</span> 🌟
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8 font-medium">
            Interactive Faith Solutions (IFS) is a faith-inspired educational technology company committed to transforming how individuals and families engage with Scripture through fun and engaging technology! 🎯
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center mb-12 overflow-hidden rounded-2xl shadow-2xl">
          <div className="w-full md:w-1/2 relative overflow-hidden">
            <img 
              src={missionImage} 
              alt="IFS Mission - Interactive Bible Learning" 
              className="w-full h-full object-cover object-left rounded-l-2xl shadow-xl transform scale-125 -ml-8" 
              style={{
                clipPath: 'inset(10% 25% 10% 10%)'
              }}
            />
          </div>
          <div className="w-full md:w-1/2 bg-gradient-to-br from-white to-blue-50 rounded-r-2xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center border-l-4 border-purple-400">
            <h3 className="text-2xl font-bold text-gray-800 mb-8">🎯 We design tools that:</h3>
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
          <div className="absolute top-4 left-4 text-4xl">✨</div>
          <div className="absolute top-4 right-4 text-4xl">🌈</div>
          <div className="absolute bottom-4 left-4 text-4xl">💫</div>
          <div className="absolute bottom-4 right-4 text-4xl">⭐</div>
          <blockquote className="text-xl md:text-2xl font-bold leading-relaxed relative z-10">
            "We believe everyone deserves a dynamic, meaningful relationship with God—powered by the best in education, animation, and AI!" 🙏✨
          </blockquote>
        </div>
      </div>
    </section>
  );
}
