import { Button } from "@/components/ui/button";
import { Church, Home, GraduationCap, Handshake, Gift, UserPlus } from "lucide-react";

export default function JoinMovement() {
  const communities = [
    {
      icon: Church,
      title: "Churches",
      description: "Transform your Bible study programs",
      bgGradient: "from-blue-400 to-indigo-500",
      emoji: "🌍"
    },
    {
      icon: Home,
      title: "Families", 
      description: "Strengthen family devotions",
      bgGradient: "from-green-400 to-emerald-500",
      emoji: "🏠"
    },
    {
      icon: GraduationCap,
      title: "Christian Schools",
      description: "Enhance biblical education",
      bgGradient: "from-purple-400 to-violet-500", 
      emoji: "🧑🏽‍🏫"
    }
  ];

  const actions = [
    {
      icon: Handshake,
      title: "Partner With Us",
      description: "Collaborate on faith education",
      bgColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
      emoji: "💬"
    },
    {
      icon: Gift,
      title: "Donate",
      description: "Support our mission",
      bgColor: "bg-gradient-to-r from-pink-500 to-red-500",
      emoji: "🙌"
    },
    {
      icon: UserPlus,
      title: "Volunteer",
      description: "Join our team",
      bgColor: "bg-gradient-to-r from-green-500 to-teal-500",
      emoji: "👩‍💻"
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-200 relative overflow-hidden">
      {/* Geometric background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400 transform rotate-45 rounded-lg"></div>
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-purple-400 transform rotate-12 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/2 w-40 h-40 bg-blue-400 transform -rotate-45 rounded-lg"></div>
      </div>
      
      {/* Subtle floating particles */}
      <div className="absolute top-16 left-16 w-3 h-3 bg-cyan-300 rounded-full animate-ping"></div>
      <div className="absolute top-32 right-24 w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
      <div className="absolute bottom-24 left-24 w-4 h-4 bg-blue-300 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-16 right-16 w-3 h-3 bg-indigo-300 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 mb-4 tracking-tight">
            JOIN THE MOVEMENT
          </h2>
          <div className="w-24 h-1 bg-cyan-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-lg text-blue-700 font-semibold max-w-2xl mx-auto">
            Transform faith education across communities worldwide
          </p>
        </div>

        {/* Communities Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-blue-800 text-center mb-8">
            Communities We Serve
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {communities.map((community, index) => {
              const IconComponent = community.icon;
              return (
                <div key={index} className="flex items-center space-x-4 bg-white/70 backdrop-blur-sm rounded-full px-6 py-4 border border-blue-200 hover:border-cyan-500 transition-all duration-300 shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-blue-900">{community.title}</h4>
                    <p className="text-blue-700 text-sm">{community.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-blue-800 text-center mb-8">
            Take Action
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {actions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <div key={index} className="group cursor-pointer">
                  <div className="flex items-center space-x-4 bg-white/70 backdrop-blur-sm rounded-2xl px-8 py-4 border border-blue-200 hover:border-cyan-500 transition-all duration-300 hover:shadow-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-blue-900">{action.title}</h4>
                      <p className="text-blue-700 text-sm">{action.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl px-8 py-6 border border-cyan-500/50 max-w-2xl mx-auto shadow-lg">
            <p className="text-blue-900 font-semibold text-lg">
              Together, we're transforming faith education worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}