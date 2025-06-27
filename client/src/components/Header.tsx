import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Smartphone } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ifsLogo from "@assets/lo1_1751018337327.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "About", href: "#about" },
    { name: "IBLU Platform", href: "#platform" },
    { name: "Our Approach", href: "#approach" },
    { name: "Features", href: "#features" },
    { name: "Blog", href: "#blog" },
    { name: "Donate", href: "#donate" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-white via-blue-50 to-white shadow-lg z-50 border-b border-blue-100 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-2">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center hover:scale-105 transition-transform duration-300">
              <img 
                src={ifsLogo} 
                alt="Interactive Faith Solutions" 
                className="h-14 w-auto drop-shadow-sm"
              />
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary hover:bg-blue-50 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-sm hover:scale-105 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-3/4"></span>
              </a>
            ))}
            <Button className="bg-gradient-to-r from-primary to-blue-600 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 rounded-full px-6 py-2">
              <Smartphone className="w-4 h-4 mr-2" />
              Get the App
            </Button>
          </div>
          
          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-700 hover:text-primary hover:bg-blue-50 px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:shadow-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </a>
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
