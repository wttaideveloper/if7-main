import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Globe } from "lucide-react";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Donate() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            Support Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Mission</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Help us bring innovative faith-based learning to families around the world.
          </p>
        </div>
        
        {/* Character Animations */}
        <div className="absolute top-16 left-4 md:left-8 w-20 h-20 md:w-28 md:h-28">
          <img 
            src={boyWithVr}
            alt="Boy with VR"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '0.7s', animationDuration: '3s'}}
          />
        </div>
        <div className="absolute top-20 right-4 md:right-8 w-20 h-20 md:w-28 md:h-28">
          <img 
            src={girlWithHeadphones}
            alt="Girl with Headphones"
            className="w-full h-full object-contain"
            style={{animation: 'sway 4s ease-in-out infinite', animationDelay: '1.5s'}}
          />
        </div>
        <div className="absolute bottom-4 right-1/4 w-16 h-16 md:w-20 md:h-20">
          <img 
            src={elohimLion}
            alt="Elohim Lion"
            className="w-full h-full object-contain"
            style={{animation: 'jump 2.8s ease-in-out infinite', animationDelay: '2.2s'}}
          />
        </div>
      </section>

      {/* Impact Story */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-3xl p-8 shadow-xl mb-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Transforming Lives Through Technology</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  "Our family discovered IBLU during a difficult time. The interactive stories helped our children 
                  not only learn about faith but find comfort and hope. Now they ask to do 'Bible time' every day!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">SM</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Sarah Mitchell</p>
                    <p className="text-gray-600">Mother of two, California</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                  <Heart className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Choose Your Impact Level</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every contribution, no matter the size, helps us reach more families and create better content. 
              Choose the giving option that works best for you.
            </p>
          </div>

          {/* Monthly Giving */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-blue-200 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">$25</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Story Supporter</h3>
              <p className="text-gray-600 mb-6">Help fund one new Bible story each month</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• Monthly impact report</li>
                <li>• Early access to new content</li>
                <li>• Supporter community access</li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white py-3 rounded-full text-lg shadow-lg">
                Support Monthly
              </Button>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-purple-300 text-center hover:scale-105 transition-transform duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">$50</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Family Champion</h3>
              <p className="text-gray-600 mb-6">Support development of new platform features</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• Everything in Story Supporter</li>
                <li>• Beta testing opportunities</li>
                <li>• Quarterly family webinars</li>
                <li>• Personalized thank you video</li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-3 rounded-full text-lg shadow-lg">
                Support Monthly
              </Button>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-green-200 text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">$100</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Mission Partner</h3>
              <p className="text-gray-600 mb-6">Enable free access for underserved communities</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>• Everything in Family Champion</li>
                <li>• Direct founder communication</li>
                <li>• Annual impact meeting</li>
                <li>• Recognition in annual report</li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 text-white py-3 rounded-full text-lg shadow-lg">
                Support Monthly
              </Button>
            </div>
          </div>

          {/* One-time Giving */}
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-3xl p-8 shadow-xl text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Prefer One-Time Giving?</h3>
            <p className="text-gray-600 mb-6">Make a single contribution to support our mission</p>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <Button variant="outline" className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 py-3 rounded-full">
                $100
              </Button>
              <Button variant="outline" className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 py-3 rounded-full">
                $250
              </Button>
              <Button variant="outline" className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 py-3 rounded-full">
                $1500
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-3 rounded-full">
                Custom Amount
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Where Your Donation Goes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">40%</h3>
              <h4 className="font-bold text-gray-700 mb-2">Content Development</h4>
              <p className="text-gray-600 text-sm">Creating new Bible stories, characters, and interactive experiences</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">25%</h3>
              <h4 className="font-bold text-gray-700 mb-2">Technology Innovation</h4>
              <p className="text-gray-600 text-sm">AI development, platform improvements, and new features</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">20%</h3>
              <h4 className="font-bold text-gray-700 mb-2">Global Outreach</h4>
              <p className="text-gray-600 text-sm">Translating content and providing free access to underserved communities</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">15%</h3>
              <h4 className="font-bold text-gray-700 mb-2">Operations</h4>
              <p className="text-gray-600 text-sm">Maintaining servers, customer support, and administrative costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Supporter Stories</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <p className="text-gray-700 italic mb-6">
                "Supporting IBLU has been one of our family's best decisions. Knowing that our contribution 
                helps other families discover the joy of interactive Bible learning brings us so much happiness."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">JD</span>
                </div>
                <div>
                  <p className="font-bold text-gray-800">John Davis</p>
                  <p className="text-gray-600">Monthly Supporter since 2024</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <p className="text-gray-700 italic mb-6">
                "As an educator, I see the incredible impact IBLU has on children's learning. Supporting this 
                mission means investing in the future of faith-based education for generations to come."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">LM</span>
                </div>
                <div>
                  <p className="font-bold text-gray-800">Lisa Martinez</p>
                  <p className="text-gray-600">Elementary Teacher & Supporter</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join our community of supporters who are transforming how families engage with Scripture through technology.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg shadow-xl transform hover:scale-105 transition-all duration-300">
              Start Monthly Giving
            </Button>
            <Button variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-full text-lg">
              Learn More About Impact
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}