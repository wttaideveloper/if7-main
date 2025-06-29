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
    <section className="py-20 bg-gradient-to-b from-blue-300 via-blue-400 to-blue-600 relative overflow-hidden">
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
            TESTIMONIALS
          </h2>
          <p className="text-xl text-pink-100 font-bold">
            Real families, real transformation! ✨
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {testimonials.map((testimonial, index) => {
            const IconComponent = testimonial.icon;
            return (
              <div key={index} className="group">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl hover:border-white/40 transition-all duration-500 transform hover:-translate-y-1">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.bgGradient} rounded-xl flex items-center justify-center shadow-lg`}>
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                        ))}
                      </div>
                      <blockquote className="text-lg font-medium text-gray-800 mb-6 leading-relaxed italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="border-t border-gray-200 pt-4">
                        <p className="font-semibold text-gray-900 text-base">{testimonial.author}</p>
                        <p className="text-gray-600 text-sm font-medium">{testimonial.location}</p>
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
            <span className="text-white font-black text-lg">Join 1M+ Happy Families Worldwide!</span>
          </div>
        </div>
      </div>
    </section>
  );
}