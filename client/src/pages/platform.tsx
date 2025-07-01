import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Play, GamepadIcon, Brain, Users } from "lucide-react";
import boyWithLaptop from "@assets/BOY 2_1751177312600.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Platform() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 font-serif">
            Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">IBLU</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Interactive Bible Learning University - Where faith meets innovation through 
            immersive storytelling, engaging games, and AI-powered learning experiences.
          </p>
          <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300 text-lg">
            <Play className="w-6 h-6 mr-2" />
            Try IBLU Now
          </Button>
        </div>
        
        {/* Character Animation */}
        <div className="absolute top-32 right-8 w-32 h-32">
          <img 
            src={boyWithLaptop}
            alt="Boy with Laptop"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '1s'}}
          />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Platform Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-blue-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-6">
                <GamepadIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Interactive Games</h3>
              <p className="text-gray-600">Engaging Bible-based games that make learning Scripture fun and memorable for the whole family.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-purple-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">AI Learning</h3>
              <p className="text-gray-600">Personalized learning paths powered by AI that adapt to each learner's pace and style.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-cyan-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Family Learning</h3>
              <p className="text-gray-600">Collaborative features that bring families together for shared spiritual growth and discovery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Elohim Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-100 to-blue-100 relative">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Meet Elohim the Lion</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Your friendly guide through biblical adventures, bringing stories to life with wisdom, courage, and joy.
          </p>
          <div className="flex justify-center">
            <img 
              src={elohimLion}
              alt="Elohim the Lion"
              className="w-64 h-64 object-contain animate-pulse"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}