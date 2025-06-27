import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  const platformLinks = [
    "IBLU Experience",
    "Features", 
    "Our Approach",
    "Get the App"
  ];

  const companyLinks = [
    "About Us",
    "Blog",
    "Donate", 
    "Contact"
  ];

  return (
    <footer className="bg-dark-gray text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-secondary mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c-1.1 0-2 .9-2 2 0 .74.4 1.39 1 1.73V7h2V5.73c.6-.34 1-.99 1-1.73 0-1.1-.9-2-2-2zm-5.5 4c-.83 0-1.5.67-1.5 1.5S5.67 9 6.5 9 8 8.33 8 7.5 7.33 6 6.5 6zm11 0c-.83 0-1.5.67-1.5 1.5S16.67 9 17.5 9 19 8.33 19 7.5 18.33 6 17.5 6zM12 9c-3.31 0-6 2.69-6 6v7h12v-7c0-3.31-2.69-6-6-6z"/>
              </svg>
              <span className="font-bold text-xl">Interactive Faith Solutions</span>
            </div>
            <p className="text-gray-300 mb-4">
              Transforming how individuals and families engage with Scripture through innovative technology and Christ-centered teaching.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors duration-200">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Platform</h4>
            <ul className="space-y-2">
              {platformLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Interactive Faith Solutions. All rights reserved. Built with faith and innovation.
          </p>
        </div>
      </div>
    </footer>
  );
}
