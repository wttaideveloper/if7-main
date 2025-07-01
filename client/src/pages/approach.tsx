import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Lightbulb, Heart, Target, Users, Brain, Shield, Gamepad2, BookOpen, PlayCircle, CheckCircle } from "lucide-react";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Approach() {
  const methodologySteps = [
    {
      number: "01",
      title: "Storytelling Foundation",
      description: "Every lesson begins with engaging biblical narratives that capture attention and imagination",
      details: ["Character-driven plots", "Visual storytelling", "Emotional connections", "Age-appropriate adaptations"]
    },
    {
      number: "02", 
      title: "Interactive Engagement",
      description: "Transform passive listening into active participation through clickable elements and decision points",
      details: ["Choice-based scenarios", "Interactive hotspots", "Mini-challenges", "Character interactions"]
    },
    {
      number: "03",
      title: "Collaborative Learning",
      description: "Foster family discussions and shared discovery through guided questions and activities",
      details: ["Family discussion prompts", "Group activities", "Shared goals", "Peer learning"]
    },
    {
      number: "04",
      title: "Practical Application",
      description: "Connect biblical lessons to real-life situations through relatable scenarios and examples",
      details: ["Modern examples", "Real-world scenarios", "Personal reflection", "Action steps"]
    }
  ];

  const learningPrinciples = [
    {
      icon: Brain,
      title: "Multi-Sensory Learning",
      description: "Engaging visual, auditory, and kinesthetic learning styles through rich multimedia experiences",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Social Constructivism",
      description: "Building knowledge through family collaboration and peer-to-peer learning interactions",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Gamepad2,
      title: "Gamification Theory",
      description: "Leveraging game mechanics to increase motivation, engagement, and retention rates",
      color: "from-green-500 to-blue-500"
    },
    {
      icon: PlayCircle,
      title: "Active Learning",
      description: "Promoting hands-on experiences rather than passive consumption of content",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Approach</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            We believe learning should be joyful, interactive, and meaningful for every family member. Our methodology combines proven educational theories with innovative technology.
          </p>
        </div>
        
        {/* Character Animations */}
        <div className="absolute top-16 left-4 md:left-8 w-20 h-20 md:w-28 md:h-28">
          <img 
            src={boyWithVr}
            alt="Boy with VR"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '0.5s', animationDuration: '3s'}}
          />
        </div>
        <div className="absolute top-20 right-4 md:right-8 w-20 h-20 md:w-28 md:h-28">
          <img 
            src={girlWithHeadphones}
            alt="Girl with Headphones"
            className="w-full h-full object-contain"
            style={{animation: 'sway 4s ease-in-out infinite', animationDelay: '1s'}}
          />
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 md:mb-12">Our Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl text-center hover:scale-105 transition-transform duration-300">
              <Lightbulb className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Innovation First</h3>
              <p className="text-gray-600 mb-4">Using cutting-edge technology to make biblical learning engaging and accessible.</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• AI-powered personalization</li>
                <li>• Advanced animation technology</li>
                <li>• Cross-platform compatibility</li>
                <li>• Continuous innovation</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl text-center hover:scale-105 transition-transform duration-300">
              <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Faith-Centered</h3>
              <p className="text-gray-600 mb-4">Every feature is designed to deepen understanding and strengthen faith.</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Biblical accuracy</li>
                <li>• Theological soundness</li>
                <li>• Spiritual growth focus</li>
                <li>• Character development</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl text-center hover:scale-105 transition-transform duration-300">
              <Target className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Purpose-Driven</h3>
              <p className="text-gray-600 mb-4">Creating meaningful connections between families and Scripture.</p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Clear learning objectives</li>
                <li>• Measurable outcomes</li>
                <li>• Family bonding focus</li>
                <li>• Long-term impact</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Learning Methodology</h2>
          
          {/* Elohim Lion Animation */}
          <div className="absolute bottom-8 right-[-2%] md:right-[-8%] w-36 h-36 md:w-44 md:h-44">
            <img 
              src={elohimLion}
              alt="Elohim Lion"
              className="w-full h-full object-contain"
              style={{animation: 'jump 3s ease-in-out infinite', animationDelay: '2s'}}
            />
          </div>
          <div className="space-y-12">
            {methodologySteps.map((step, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center mb-4">
                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500 mr-4">
                      {step.number}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 text-lg mb-6">{step.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-sm text-gray-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 shadow-lg">
                    <div className="h-48 bg-gradient-to-r from-purple-400 to-blue-500 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">Step {step.number}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Principles */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Educational Foundations</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our approach is grounded in proven educational theories and research-backed methodologies that enhance learning effectiveness.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {learningPrinciples.map((principle, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 bg-gradient-to-r ${principle.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <principle.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{principle.title}</h3>
                <p className="text-gray-600 text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Quality */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Safety & Quality Assurance</h2>
              <p className="text-gray-600 text-lg mb-6">
                We maintain the highest standards for content quality, child safety, and educational effectiveness through rigorous testing and review processes.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Shield className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Child-safe content with parental controls</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-6 h-6 text-blue-500 mr-3" />
                  <span className="text-gray-700">Theologically reviewed by biblical scholars</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-6 h-6 text-purple-500 mr-3" />
                  <span className="text-gray-700">Tested with families and educators</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-cyan-500 mr-3" />
                  <span className="text-gray-700">Age-appropriate content verification</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 shadow-xl">
              <div className="text-center">
                <Shield className="w-24 h-24 text-blue-500 mx-auto mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Quality Promise</h3>
                <p className="text-gray-600">
                  Every piece of content undergoes extensive review by our team of educators, 
                  theologians, and child development experts before reaching families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}