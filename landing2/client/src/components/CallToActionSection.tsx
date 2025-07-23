import { Button } from "@/components/ui/button";
import { Rocket, Clock, Shield } from "lucide-react";
import elohimLion from "@assets/LION 1_1751181047999.png";

export function CallToActionSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 relative overflow-hidden">
      {/* Animated Elohim Lion */}
      <div className="absolute top-8 right-8 z-10">
        <img 
          src={elohimLion} 
          alt="Elohim Lion" 
          className="w-32 h-32 md:w-40 md:h-40 character-animation jump-dynamic opacity-80"
          style={{ animationDelay: '0.5s' }}
        />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-white rounded-full"></div>
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
            <Clock className="w-4 h-4 mr-2" />
            Limited Time: 50% Off First Year
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Don't Miss This Opportunity to Transform Your Family's Faith Journey
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Join over 10,000 families who have already discovered the joy of interactive Bible learning. 
            Start your free trial today and see the difference IBLUWORLD makes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <Button 
            size="lg" 
            className="bg-white text-purple-600 hover:bg-gray-100 transition-all duration-300 shadow-lg text-lg px-8 py-4 rounded-full font-bold transform hover:scale-105"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Start Your Free Trial
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-purple-600 transition-all duration-300 text-lg px-8 py-4 font-bold rounded-full transform hover:scale-105 shadow-lg"
          >
            Watch Demo Video
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-white/90">
          <div className="flex items-center justify-center">
            <Shield className="w-6 h-6 mr-3" />
            <span>30-Day Money-Back Guarantee</span>
          </div>
          <div className="flex items-center justify-center">
            <Clock className="w-6 h-6 mr-3" />
            <span>Cancel Anytime</span>
          </div>
          <div className="flex items-center justify-center">
            <Rocket className="w-6 h-6 mr-3" />
            <span>Instant Access</span>
          </div>
        </div>

        <div className="mt-8 text-white/80">
          <p className="text-sm">
            Trusted by Christian families worldwide • Featured in Focus on the Family • Award-winning educational platform
          </p>
        </div>
      </div>
    </section>
  );
}