import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Mother of 3",
      content: "IBLUWORLD has completely transformed our family's Bible study time. My children actually look forward to learning with Elohim the Lion!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Pastor Michael Chen",
      role: "Youth Pastor",
      content: "I've recommended IBLUWORLD to every family in our congregation. The interactive storytelling makes Scripture come alive for kids.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Rebecca Martinez",
      role: "Homeschool Mom",
      content: "The VR experience is incredible! My 8-year-old feels like he's actually walking with Bible heroes. Worth every penny.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            What Families Are Saying
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join thousands of families who have transformed their faith journey with IBLUWORLD
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-purple-300 mb-2" />
                  <p className="text-gray-700 leading-relaxed">
                    {testimonial.content}
                  </p>
                </div>
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center px-6 py-3 bg-green-50 text-green-800 rounded-full">
            <Star className="w-5 h-5 mr-2 text-green-600 fill-current" />
            <span className="font-medium">4.9/5 average rating from 2,500+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}