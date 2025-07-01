import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Sparkles } from "lucide-react";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center px-4">
          <div className="relative">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">IFS7 White</span>
            </h1>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-300 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute -bottom-2 -left-8 w-8 h-8 bg-pink-300 rounded-full animate-pulse opacity-40"></div>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            We're transforming how families connect with Scripture through innovative technology, 
            creating joyful learning experiences that bring faith to life for everyone.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-purple-100">
                <div className="flex items-center mb-6">
                  <Heart className="w-8 h-8 text-red-500 mr-3" />
                  <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Interactive Faith Solutions (IFS) is dedicated to revolutionizing biblical education 
                  through cutting-edge technology. We believe that learning about faith should be 
                  engaging, interactive, and accessible to every family.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <BookOpen className="w-6 h-6 text-blue-500 mr-3" />
                    <span className="text-gray-700">Interactive Bible Learning</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-6 h-6 text-purple-500 mr-3" />
                    <span className="text-gray-700">Family-Centered Approach</span>
                  </div>
                  <div className="flex items-center">
                    <Sparkles className="w-6 h-6 text-cyan-500 mr-3" />
                    <span className="text-gray-700">Innovative Technology</span>
                  </div>
                </div>
              </div>
              
              {/* Character Animation - Boy with VR */}
              <div className="absolute -top-6 -right-6 w-24 h-24 z-10">
                <img 
                  src={boyWithVr}
                  alt="Boy with VR"
                  className="w-full h-full object-contain animate-bounce"
                  style={{animationDelay: '0.5s'}}
                />
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Why We Started</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  We recognized that traditional methods of biblical education weren't keeping 
                  pace with how children learn today. Our founders envisioned a platform that 
                  would make Scripture come alive through animation, gamification, and AI.
                </p>
                <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
                  Learn More About IBLU
                </Button>
              </div>
              
              {/* Character Animation - Girl with Headphones */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 z-10">
                <img 
                  src={girlWithHeadphones}
                  alt="Girl with Headphones"
                  className="w-full h-full object-contain animate-pulse"
                  style={{animationDelay: '1s'}}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Elohim Lion */}
        <div className="absolute bottom-4 right-4 w-32 h-32 opacity-30">
          <img 
            src={elohimLion}
            alt="Elohim the Lion"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '2s'}}
          />
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 md:py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-lg border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Faith-Centered</h3>
              <p className="text-gray-600">Everything we create is rooted in biblical truth and designed to strengthen faith.</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-lg border-2 border-purple-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Family First</h3>
              <p className="text-gray-600">We believe families learn best together, creating shared experiences and memories.</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-cyan-50 to-green-50 rounded-3xl shadow-lg border-2 border-cyan-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Innovation</h3>
              <p className="text-gray-600">We harness the latest technology to make learning engaging and accessible.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Story Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded by passionate educators and technology innovators who saw the need for engaging biblical education
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">The Beginning</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                IFS7 White was born from a simple observation: children today learn differently than previous generations. 
                They're digital natives who expect interactive, engaging content that captures their imagination.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our founders, combining decades of experience in education and technology, set out to create a platform 
                that would make Scripture as engaging as their favorite games and shows.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                We envision a world where every child looks forward to learning about faith, where families gather 
                around technology not to be entertained, but to grow together spiritually.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Through IBLU, we're not just teaching Bible stories – we're helping families build lasting relationships 
                with God and each other through shared learning experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-500 mb-2">10K+</div>
              <div className="text-gray-600">Families Served</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-500 mb-2">50+</div>
              <div className="text-gray-600">Bible Stories Interactive</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-cyan-500 mb-2">25+</div>
              <div className="text-gray-600">Countries Reached</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-500 mb-2">98%</div>
              <div className="text-gray-600">Parent Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}