import { Button } from "@/components/ui/button";
import { GraduationCap, Heart, TrendingUp, Globe, ArrowRight } from "lucide-react";

export default function FeaturedPlatform() {
  const features = [
    {
      icon: GraduationCap,
      title: "Learn from animated Bible guides",
      bgColor: "bg-primary"
    },
    {
      icon: Heart,
      title: "Walk with Elohim the Lion, your spiritual companion",
      bgColor: "bg-secondary"
    },
    {
      icon: TrendingUp,
      title: "Track growth through spiritual achievements",
      bgColor: "bg-accent"
    },
    {
      icon: Globe,
      title: "Join a global learning community",
      bgColor: "bg-primary"
    }
  ];

  return (
    <section className="py-16 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
            FEATURED PLATFORM: <span className="text-primary">IBLU</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Interactive Bible Learning University (IBLU) is our flagship cross-platform experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Spiritual lion companion Elohim" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <IconComponent className="text-white text-xl w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-text-primary mb-2">{feature.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Button className="bg-secondary text-white hover:bg-yellow-600 transition-colors duration-200 shadow-lg text-lg px-8 py-4">
            Explore the IBLU Experience
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
