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
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            WHAT WE DO: <span className="text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text">The IFS Mission</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-4xl mx-auto leading-relaxed mb-8">
            Interactive Faith Solutions (IFS) is a faith-inspired educational technology company committed to transforming how individuals and families engage with Scripture.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-light-gray rounded-xl p-8">
            <h3 className="text-xl font-semibold text-text-primary mb-6">We design tools that:</h3>
            <ul className="space-y-4">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <li key={index} className="flex items-start">
                    <IconComponent className={`${feature.color} text-xl mr-3 mt-1 w-6 h-6`} />
                    <span className="text-text-secondary">{feature.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <img 
              src={missionImage} 
              alt="IFS Mission - Interactive Bible Learning" 
              className="rounded-xl shadow-lg w-full h-auto" 
            />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <blockquote className="text-xl md:text-2xl font-medium leading-relaxed">
            "We believe everyone deserves a dynamic, meaningful relationship with God—powered by the best in education, animation, and AI."
          </blockquote>
        </div>
      </div>
    </section>
  );
}
