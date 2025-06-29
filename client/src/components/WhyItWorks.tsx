import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Brain, Book, Lightbulb } from "lucide-react";

export default function WhyItWorks() {
  const approaches = [
    {
      icon: Book,
      title: "Theology",
      description: "Sound biblical foundation",
      color: "text-blue-600",
      bgColor: "from-blue-100 to-blue-200"
    },
    {
      icon: Brain,
      title: "Technology", 
      description: "Cutting-edge digital tools",
      color: "text-purple-600",
      bgColor: "from-purple-100 to-purple-200"
    },
    {
      icon: Heart,
      title: "Pedagogy",
      description: "Proven teaching methods",
      color: "text-cyan-600", 
      bgColor: "from-cyan-100 to-cyan-200"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6 flex items-center justify-center gap-3">
            <Lightbulb className="text-cyan-500 w-10 h-10 fill-current" />
            WHY IT WORKS: <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Our FaithTech Approach</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
            We blend theology, technology, and pedagogy to build faith that lasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {approaches.map((approach, index) => {
            const IconComponent = approach.icon;
            return (
              <div key={index} className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className={`relative bg-gradient-to-br ${approach.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/50`}>
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <IconComponent className={`w-10 h-10 ${approach.color}`} />
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 mb-3">{approach.title}</h3>
                    <p className="text-gray-700 font-semibold">{approach.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black text-lg px-8 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
            📖 Learn Our Full Approach
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}