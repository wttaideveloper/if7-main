import { Button } from "@/components/ui/button";
import { Church, Home, GraduationCap, MessageCircle, Heart, UserPlus } from "lucide-react";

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
      icon: MessageCircle,
      title: "Partner With Us",
      description: "Collaborate on faith education",
      bgColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
      emoji: "💬"
    },
    {
      icon: Heart,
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
    <section className="py-20 bg-gradient-to-br from-purple-800 via-indigo-700 to-blue-800 relative overflow-hidden">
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
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            JOIN THE MOVEMENT
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-blue-100 font-semibold max-w-2xl mx-auto">
            Transform faith education across communities worldwide
          </p>
        </div>

        {/* Communities Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Communities We Serve
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communities.map((community, index) => {
              const IconComponent = community.icon;
              return (
                <div key={index} className="relative group">
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-2">
                    <div className="text-center">
                      <div className="text-5xl mb-6">{community.emoji}</div>
                      <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-xl">
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-4">{community.title}</h4>
                      <p className="text-blue-100 font-medium">{community.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Take Action
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {actions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <div key={index} className="group cursor-pointer">
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:border-cyan-400/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="text-4xl">{action.emoji}</div>
                      <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-white">{action.title}</h4>
                      <p className="text-blue-100 text-sm">{action.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6 border border-cyan-400/30 max-w-2xl mx-auto">
            <p className="text-white font-semibold text-lg">
              Together, we're transforming faith education worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}