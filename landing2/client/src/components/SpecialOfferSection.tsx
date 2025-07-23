import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Star } from "lucide-react";
import boyWithVR from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export function SpecialOfferSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 relative overflow-hidden">
      {/* Character Animations */}
      <div className="absolute top-8 left-8 z-10">
        <img 
          src={boyWithVR} 
          alt="Boy with VR" 
          className="w-24 h-24 md:w-32 md:h-32 character-animation bounce-gentle"
          style={{ animationDelay: '0.5s' }}
        />
      </div>
      <div className="absolute top-12 right-12 z-10">
        <img 
          src={girlWithHeadphones} 
          alt="Girl with headphones" 
          className="w-20 h-20 md:w-28 md:h-28 character-animation sway-gentle"
          style={{ animationDelay: '1s' }}
        />
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <img 
          src={elohimLion} 
          alt="Elohim Lion" 
          className="w-28 h-28 md:w-36 md:h-36 character-animation jump-dynamic"
          style={{ animationDelay: '1.5s' }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-4">
            <Clock className="w-4 h-4 mr-2" />
            Limited Time Offer - Ends Soon!
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Join the <span className="text-purple-600">IBLUWORLD</span> Family
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get exclusive early access to premium features and save 50% on your first year
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          <Card className="relative overflow-hidden border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 transform hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-gray-800">Family Plan</CardTitle>
              <CardDescription>Perfect for families with children of all ages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-800">$29.99</div>
                <div className="text-sm text-gray-500 line-through">$59.99</div>
                <div className="text-sm text-green-600 font-medium">Save 50% - First Year</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Unlimited access for up to 6 family members</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Interactive Bible stories with Elohim</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Progress tracking for each child</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Premium character animations</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-2 border-cyan-200 hover:border-cyan-400 transition-all duration-300 transform hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-cyan-600" />
              </div>
              <CardTitle className="text-xl text-gray-800">Premium Plus</CardTitle>
              <CardDescription>Advanced features for dedicated families</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-800">$49.99</div>
                <div className="text-sm text-gray-500 line-through">$99.99</div>
                <div className="text-sm text-green-600 font-medium">Save 50% - First Year</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Everything in Family Plan</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">VR Bible experience with headsets</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">AI-powered personalized learning</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Priority support from our team</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700">
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 transform hover:scale-105">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-gray-800">Lifetime Access</CardTitle>
              <CardDescription>One-time investment for your family's faith</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-800">$299.99</div>
                <div className="text-sm text-gray-500 line-through">$599.99</div>
                <div className="text-sm text-green-600 font-medium">Save 50% - Limited Time</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Everything in Premium Plus</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Lifetime access - no monthly fees</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Early access to new features</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-sm text-gray-600">Exclusive community access</span>
                </li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                Get Lifetime Access
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">
            30-day money-back guarantee • Cancel anytime • Secure payment
          </p>
          <div className="flex justify-center items-center space-x-4 text-xs text-gray-400">
            <span>Trusted by 10,000+ families</span>
            <span>•</span>
            <span>Featured in Christian Education Weekly</span>
            <span>•</span>
            <span>4.9/5 stars on TrustPilot</span>
          </div>
        </div>
      </div>
    </section>
  );
}