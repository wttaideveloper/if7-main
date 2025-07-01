import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Smartphone } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "wouter";
import ifsLogo from "@assets/lo1_1751018337327.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "About", href: "/about" },
    { name: "IBLU Platform", href: "/platform" },
    { name: "Our Approach", href: "/approach" },
    { name: "Features", href: "/features" },
    { name: "Products", href: "/products" },
    { name: "Blog", href: "/blog" },
    { name: "Donate", href: "/donate" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-black bg-opacity-30 shadow-lg z-50 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18 py-2">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <div className="flex items-center hover:scale-105 transition-transform duration-300 cursor-pointer">
                <img 
                  src={ifsLogo} 
                  alt="Interactive Faith Solutions" 
                  className="h-16 sm:h-18 lg:h-20 w-auto drop-shadow-sm"
                />
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link key={item.name} href={item.href}>
                <div className="text-white hover:text-cyan-300 hover:bg-purple-500 hover:bg-opacity-30 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 hover:shadow-lg hover:scale-105 relative group cursor-pointer">
                  {item.name}
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-cyan-300 transition-all duration-300 group-hover:w-3/4"></span>
                </div>
              </Link>
            ))}
            <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 rounded-full px-6 py-2 font-bold">
              <Smartphone className="w-4 h-4 mr-2" />
              Get the App
            </Button>
          </div>
          
          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:text-cyan-300 hover:bg-white/10">
                  <Menu className="h-6 w-6 text-white" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                    >
                      <div 
                        className="text-gray-700 hover:text-primary hover:bg-blue-50 px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:shadow-sm cursor-pointer"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </div>
                    </Link>
                  ))}
                  <Button className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200 mt-4">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Get the App
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
