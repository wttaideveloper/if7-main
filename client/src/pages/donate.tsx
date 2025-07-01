import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Globe } from "lucide-react";

export default function Donate() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 font-serif">
            Support Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Mission</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Help us bring innovative faith-based learning to families around the world.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 shadow-xl border-4 border-purple-100 text-center mb-12">
            <Heart className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Support Makes a Difference</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Every donation helps us develop new features, create more content, and make IBLU 
              accessible to families who need it most. Together, we can transform how children 
              learn about faith.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Button className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white py-4 rounded-full text-lg shadow-lg">
                $25 Monthly
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-4 rounded-full text-lg shadow-lg">
                $50 Monthly
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-white py-4 rounded-full text-lg shadow-lg">
                $100 Monthly
              </Button>
            </div>
            <Button className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-8 py-3 rounded-full">
              One-Time Donation
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
              <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Reach More Families</h3>
              <p className="text-gray-600">Help us expand IBLU to serve families worldwide</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
              <BookOpen className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Create More Content</h3>
              <p className="text-gray-600">Fund development of new interactive Bible stories</p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
              <Globe className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Global Impact</h3>
              <p className="text-gray-600">Make faith-based learning accessible everywhere</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}