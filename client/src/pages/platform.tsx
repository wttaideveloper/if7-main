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
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">IBLU</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 md:mb-8 px-2">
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
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-4 border-blue-100 hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-4 md:mb-6 mx-auto">
                <GamepadIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3 text-center">Interactive Games</h3>
              <p className="text-gray-600 text-sm md:text-base text-center">Engaging Bible-based games that make learning Scripture fun and memorable for the whole family.</p>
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

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How IBLU Works</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Choose Your Adventure</h3>
              <p className="text-gray-600">Select from dozens of interactive Bible stories, each designed to teach important lessons through engaging gameplay.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Learn Together</h3>
              <p className="text-gray-600">Join Elohim and other characters as they guide your family through immersive storytelling and interactive challenges.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Grow in Faith</h3>
              <p className="text-gray-600">Complete activities, answer questions, and discuss lessons as a family to deepen understanding and strengthen bonds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bible Stories Available */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Featured Bible Stories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Noah's Ark", description: "Join Noah and learn about obedience and God's protection", color: "from-blue-500 to-cyan-500" },
              { title: "David and Goliath", description: "Discover courage and faith through David's incredible story", color: "from-purple-500 to-pink-500" },
              { title: "The Good Samaritan", description: "Learn about kindness and helping others in need", color: "from-green-500 to-blue-500" },
              { title: "Moses and the Red Sea", description: "Experience God's power and deliverance", color: "from-red-500 to-orange-500" },
              { title: "Daniel in the Lion's Den", description: "Learn about faith and God's protection in difficult times", color: "from-yellow-500 to-red-500" },
              { title: "Jesus Feeds 5000", description: "Witness miracles and learn about sharing", color: "from-indigo-500 to-purple-500" }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 shadow-xl border-2 border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className={`w-full h-32 bg-gradient-to-r ${story.color} rounded-2xl mb-4 flex items-center justify-center`}>
                  <span className="text-white text-2xl font-bold">{story.title.split(' ')[0]}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{story.title}</h3>
                <p className="text-gray-600 text-sm">{story.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elohim Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-100 to-blue-100 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Meet Elohim the Lion</h2>
              <p className="text-xl text-gray-600 mb-6">
                Your friendly guide through biblical adventures, bringing stories to life with wisdom, courage, and joy.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Guides children through interactive Bible stories</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Teaches important life lessons with wisdom and humor</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Encourages family discussions and spiritual growth</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={elohimLion}
                alt="Elohim the Lion"
                className="w-80 h-80 object-contain animate-pulse"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Powered by Advanced Technology</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">AI Learning</h3>
              <p className="text-gray-600 text-sm">Personalized learning paths that adapt to each child's pace</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">HD Animation</h3>
              <p className="text-gray-600 text-sm">Beautiful 3D animations that bring Bible stories to life</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <GamepadIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Interactive Games</h3>
              <p className="text-gray-600 text-sm">Educational mini-games that reinforce biblical lessons</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Family Sync</h3>
              <p className="text-gray-600 text-sm">Connect multiple devices for shared family experiences</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}