import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Play, Users, BookOpen, Gamepad2, Brain, Heart, Shield, Sparkles, Volume2, Trophy, Clock, Star } from "lucide-react";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Features() {
  const coreFeatures = [
    {
      icon: Play,
      title: "Interactive Videos",
      description: "High-quality animated Bible stories with clickable elements and decision points",
      details: ["HD 3D Animation", "Voice narration", "Interactive hotspots", "Multiple viewing modes"]
    },
    {
      icon: Gamepad2,
      title: "Educational Games",
      description: "Mini-games and puzzles that reinforce biblical lessons through play",
      details: ["Memory games", "Puzzle solving", "Adventure quests", "Character building"]
    },
    {
      icon: Users,
      title: "Family Mode",
      description: "Collaborative features designed for families to learn and grow together",
      details: ["Multi-device sync", "Family discussions", "Shared progress", "Group activities"]
    },
    {
      icon: BookOpen,
      title: "Study Guides",
      description: "Comprehensive materials with quizzes, activities, and discussion questions",
      details: ["Age-appropriate content", "Progress tracking", "Printable materials", "Teacher resources"]
    }
  ];

  const advancedFeatures = [
    {
      icon: Brain,
      title: "AI Learning Assistant",
      description: "Personalized learning paths that adapt to each child's pace and interests",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Volume2,
      title: "Audio Stories",
      description: "Professional narration with sound effects and background music",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Rewards and badges that celebrate learning milestones and progress",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "Child-safe platform with parental controls and content filtering",
      color: "from-green-500 to-blue-500"
    },
    {
      icon: Clock,
      title: "Progress Tracking",
      description: "Detailed analytics for parents to monitor learning progress",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Star,
      title: "Offline Access",
      description: "Download content for learning anywhere, even without internet",
      color: "from-cyan-500 to-green-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            Amazing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Features</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Discover all the wonderful ways IBLU makes learning about faith fun and engaging for the whole family.
          </p>
        </div>
        
        {/* Character Animations */}
        <div className="absolute top-20 left-4 md:left-8 w-16 h-16 md:w-24 md:h-24">
          <img 
            src={boyWithVr}
            alt="Boy with VR"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '0.5s', animationDuration: '2s'}}
          />
        </div>
        <div className="absolute top-32 right-4 md:right-8 w-16 h-16 md:w-24 md:h-24">
          <img 
            src={girlWithHeadphones}
            alt="Girl with Headphones"
            className="w-full h-full object-contain"
            style={{animation: 'sway 3s ease-in-out infinite', animationDelay: '1s'}}
          />
        </div>
      </section>

      {/* Core Features */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 md:mb-12">Core Features</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {coreFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:scale-105 transition-transform duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm md:text-base">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center text-xs md:text-sm text-gray-600 justify-center sm:justify-start">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                          <span className="text-left">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-12 md:py-16 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 md:mb-12">Advanced Technology</h2>
          
          {/* Elohim Lion Animation */}
          <div className="absolute bottom-8 right-[-2%] md:right-[-8%] w-32 h-32 md:w-40 md:h-40">
            <img 
              src={elohimLion}
              alt="Elohim Lion"
              className="w-full h-full object-contain"
              style={{animation: 'jump 2.5s ease-in-out infinite', animationDelay: '2s'}}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {advancedFeatures.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-4 md:p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Age-Appropriate Content */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Content for Every Age</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ages 3-6</h3>
              <p className="text-gray-600">Simple stories with bright colors, basic concepts, and gentle characters that introduce God's love.</p>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>• Simple tap interactions</li>
                <li>• Bright, colorful animations</li>
                <li>• Short attention spans considered</li>
                <li>• Basic moral lessons</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ages 7-11</h3>
              <p className="text-gray-600">Interactive adventures with puzzles, choices, and deeper exploration of biblical characters and lessons.</p>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>• Interactive decision making</li>
                <li>• Character development</li>
                <li>• Educational mini-games</li>
                <li>• Discussion prompts</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Ages 12+</h3>
              <p className="text-gray-600">Complex narratives with real-world applications, leadership lessons, and preparation for adult faith.</p>
              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                <li>• Complex moral scenarios</li>
                <li>• Real-world applications</li>
                <li>• Leadership development</li>
                <li>• Faith and culture topics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Experience IBLU?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of families who are already transforming their faith journey with interactive learning.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg shadow-xl transform hover:scale-105 transition-all duration-300">
              Start Free Trial
            </Button>
            <Button variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-full text-lg">
              Watch Demo Video
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}