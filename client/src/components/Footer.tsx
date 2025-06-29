import { Facebook, Twitter, Youtube, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/lo1_1751018337327.png";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-black/80 via-blue-900/50 to-purple-900/50 text-white py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-blue-800/40 to-purple-800/40"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Newsletter Signup */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-black text-white mb-4">
            Stay Connected with IFS!
          </h3>
          <p className="text-gray-300 mb-6">Get the latest updates on IBLU and faith education</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold px-6 py-3 rounded-full">
              <Mail className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="IFS Logo" 
                className="w-12 h-12 object-contain"
              />
              <h3 className="text-xl font-black text-cyan-300">Interactive Faith Solutions</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Transforming Bible learning through innovation, animation, and AI.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
              <Youtube className="w-6 h-6 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">IBLU Features</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Our Approach</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Download</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Community</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Partner With Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Donate</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Volunteer</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Terms</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Statement of Faith</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            <strong>IFS © 2025</strong> | All rights reserved | Built with faith and innovation
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Developed by <a href="https://wisdomtoothtechnologies.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">Wisdom Tooth Technologies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
