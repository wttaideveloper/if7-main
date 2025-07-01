import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Play, Users, BookOpen, Gamepad2 } from "lucide-react";

export default function Features() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 font-serif">
            Amazing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Features</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover all the wonderful ways IBLU makes learning about faith fun and engaging.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <Play className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Interactive Videos</h3>
            <p className="text-gray-600 text-sm">Animated Bible stories that come to life</p>
          </div>
          
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <Gamepad2 className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Fun Games</h3>
            <p className="text-gray-600 text-sm">Educational games that make learning enjoyable</p>
          </div>
          
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <Users className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Family Mode</h3>
            <p className="text-gray-600 text-sm">Learn together as a family</p>
          </div>
          
          <div className="bg-white rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <BookOpen className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Study Guides</h3>
            <p className="text-gray-600 text-sm">Interactive study materials and quizzes</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}