import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Sparkles, Globe, Target } from "lucide-react";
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
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">IFS7</span>
            </h1>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-300 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute -bottom-2 -left-8 w-8 h-8 bg-pink-300 rounded-full animate-pulse opacity-40"></div>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Interactive Faith Solutions LLC (IFS) is a faith-motivated educational technology company 
            dedicated to revolutionizing how people and families interact with Scripture.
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
                  We want to transform Bible learning by using innovative, Christ-focused technology which makes 
                  Scripture interesting, accessible, and life-changing for all generations.
                </p>
                <div className="space-y-3 text-gray-700">
                  <p className="font-semibold">We are committed to:</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex items-start">
                      <BookOpen className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                      <span>Developing interactive Bible learning tools that combine animation, gamification, and adaptive technology</span>
                    </div>
                    <div className="flex items-start">
                      <Users className="w-5 h-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                      <span>Creating customizable learning experiences for users from early childhood to old age</span>
                    </div>
                    <div className="flex items-start">
                      <Sparkles className="w-5 h-5 text-cyan-500 mr-3 mt-1 flex-shrink-0" />
                      <span>Equipping families, churches, and schools with community-driven educational solutions</span>
                    </div>
                    <div className="flex items-start">
                      <Heart className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                      <span>Building a worldwide community of disciples who study, share, and live out God's Word</span>
                    </div>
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
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Vision</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  To ignite a global movement of spiritually grounded, Bible-literate individuals and families 
                  by transforming how Scripture is learned, lived, and shared—through technology, creativity, and community.
                </p>
                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  We see a world where all people, from all generations, have available interactive and motivating 
                  biblical learning that enriches their relationship with God and enables them to live out the gospel 
                  with conviction and intention.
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-lg border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Christ-Centered Innovation</h3>
              <p className="text-gray-600 text-sm md:text-base">True innovation begins with Christ at the center. Every feature is guided by biblical principles.</p>
            </div>
            
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-lg border-2 border-purple-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Biblical Integrity</h3>
              <p className="text-gray-600 text-sm md:text-base">We honor the Bible as the infallible Word of God. All content is theologically sound and spiritually uplifting.</p>
            </div>
            
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-cyan-50 to-green-50 rounded-3xl shadow-lg border-2 border-cyan-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Family & Community Empowerment</h3>
              <p className="text-gray-600 text-sm md:text-base">Building strong spiritual communities through meaningful connection and collective growth.</p>
            </div>
            
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl shadow-lg border-2 border-yellow-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Excellence in Education</h3>
              <p className="text-gray-600 text-sm md:text-base">Highest standards of educational quality ensuring users are engaged, challenged, and spiritually enriched.</p>
            </div>
            
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl shadow-lg border-2 border-green-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Accessibility for All</h3>
              <p className="text-gray-600 text-sm md:text-base">From toddlers to seniors, beginners to scholars—we design for everyone across all devices and languages.</p>
            </div>
            
            <div className="text-center p-6 md:p-8 bg-gradient-to-br from-red-50 to-pink-50 rounded-3xl shadow-lg border-2 border-red-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">Global Mission Focus</h3>
              <p className="text-gray-600 text-sm md:text-base">Part of the Great Commission—evangelizing, discipling, and inspiring individuals worldwide to walk with God.</p>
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
              Founded by Pastor Samuel Kalappa, IFS is where innovation meets inspiration.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">The Beginning</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Core to IFS is IBLU — Interactive Bible Learning University — a groundbreaking virtual platform 
                developed to be fun, convenient, and fruitful for people of all ages.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We think that all people should have a vibrant and significant relationship with God. 
                That is why our team has brought together the very best in learning design, animation, 
                and artificial intelligence technology to produce content that touches the heart while informing the brain.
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