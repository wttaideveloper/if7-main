import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Smartphone } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center">
              <svg className="w-8 h-8 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c-1.1 0-2 .9-2 2 0 .74.4 1.39 1 1.73V7h2V5.73c.6-.34 1-.99 1-1.73 0-1.1-.9-2-2-2zm-5.5 4c-.83 0-1.5.67-1.5 1.5S5.67 9 6.5 9 8 8.33 8 7.5 7.33 6 6.5 6zm11 0c-.83 0-1.5.67-1.5 1.5S16.67 9 17.5 9 19 8.33 19 7.5 18.33 6 17.5 6zM12 9c-3.31 0-6 2.69-6 6v7h12v-7c0-3.31-2.69-6-6-6z"/>
              </svg>
              <span className="font-bold text-xl text-text-primary">IFS7</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-text-secondary hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
            <Button className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200">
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
                      className="text-text-secondary hover:text-primary transition-colors duration-200 font-medium py-2"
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
