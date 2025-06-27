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
    <section className="py-20 bg-gradient-to-br from-orange-400 via-yellow-400 to-amber-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-12 left-12 w-24 h-24 bg-white/20 rounded-full animate-bounce"></div>
      <div className="absolute top-20 right-20 w-16 h-16 bg-orange-200/30 rounded-full animate-pulse"></div>
      <div className="absolute bottom-16 left-20 w-20 h-20 bg-yellow-200/30 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-24 right-12 w-18 h-18 bg-white/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg">
            🟤 JOIN THE MOVEMENT
          </h2>
          <p className="text-2xl text-orange-100 font-bold mb-8">
            Be part of the faith revolution! 🚀
          </p>
        </div>

        {/* Communities Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-black text-white text-center mb-12">
            Who We Serve ✨
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communities.map((community, index) => {
              const IconComponent = community.icon;
              return (
                <div key={index} className="relative group">
                  <div className="absolute -inset-2 bg-white rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                  <div className={`relative bg-gradient-to-br ${community.bgGradient} rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 border-4 border-white/30`}>
                    <div className="text-center">
                      <div className="text-4xl mb-4">{community.emoji}</div>
                      <div className="w-16 h-16 mx-auto mb-6 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                        <IconComponent className="w-8 h-8 text-gray-700" />
                      </div>
                      <h4 className="text-2xl font-black text-white mb-3">{community.title}</h4>
                      <p className="text-white/90 font-semibold">{community.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-black text-white text-center mb-12">
            Get Involved 🎯
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {actions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Button
                  key={index}
                  className={`${action.bgColor} hover:scale-105 text-white font-black text-lg py-8 px-6 rounded-2xl shadow-2xl transition-all duration-300 border-4 border-white/20 h-auto`}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="text-3xl">{action.emoji}</div>
                    <IconComponent className="w-8 h-8" />
                    <span className="text-xl">{action.title}</span>
                    <span className="text-sm opacity-90">{action.description}</span>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <div className="inline-block relative">
            <div className="absolute -inset-3 bg-white rounded-full blur opacity-30 animate-pulse"></div>
            <div className="relative bg-white/90 backdrop-blur-sm rounded-full px-8 py-4 shadow-2xl">
              <p className="text-orange-600 font-black text-xl">
                🌟 Together, we're transforming faith education! 🌟
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}