import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Lightbulb, Heart, Target } from "lucide-react";

export default function Approach() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 font-serif">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Approach</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We believe learning should be joyful, interactive, and meaningful for every family member.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <Lightbulb className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Innovation First</h3>
            <p className="text-gray-600">Using cutting-edge technology to make biblical learning engaging and accessible.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Faith-Centered</h3>
            <p className="text-gray-600">Every feature is designed to deepen understanding and strengthen faith.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <Target className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Purpose-Driven</h3>
            <p className="text-gray-600">Creating meaningful connections between families and Scripture.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}