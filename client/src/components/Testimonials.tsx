import { Quote, Star, Users, Heart } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "My children have fallen in love with Bible study thanks to IBLU!",
      author: "A. Thomas",
      location: "NJ",
      icon: Heart,
      bgGradient: "from-pink-400 to-red-400"
    },
    {
      quote: "As a Sabbath School leader, this is the tool I've prayed for.",
      author: "Pastor R. Emmanuel", 
      location: "India",
      icon: Users,
      bgGradient: "from-blue-400 to-cyan-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute top-16 left-16 w-16 h-16 bg-yellow-300 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute top-32 right-24 w-12 h-12 bg-white rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-24 left-24 w-20 h-20 bg-orange-300 rounded-full opacity-20 animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-16 right-16 w-14 h-14 bg-green-300 rounded-full opacity-20 animate-pulse" style={{animationDelay: '0.5s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg">
            <Quote className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            🗨️ TESTIMONIALS
          </h2>
          <p className="text-xl text-pink-100 font-bold">
            Real families, real transformation! ✨
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {testimonials.map((testimonial, index) => {
            const IconComponent = testimonial.icon;
            return (
              <div key={index} className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-white rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse"></div>
                <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${testimonial.bgGradient} rounded-full flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <blockquote className="text-lg font-bold text-gray-800 mb-4 leading-relaxed">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center">
                        <div>
                          <p className="font-black text-gray-800 text-lg">{testimonial.author}</p>
                          <p className="text-gray-600 font-semibold">{testimonial.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-white/20 backdrop-blur-sm rounded-full px-8 py-4 border border-white/30">
            <Users className="w-6 h-6 text-white" />
            <span className="text-white font-black text-lg">Join 1M+ Happy Families Worldwide! 🌍</span>
          </div>
        </div>
      </div>
    </section>
  );
}