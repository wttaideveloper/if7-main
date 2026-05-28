import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductsSection from "@/components/ProductsSection";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-8 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            ELOHIM <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Products</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Show your faith with our exclusive ELOHIM merchandise featuring our beloved lion character.
          </p>
        </div>
        
        {/* Character Animations */}
        <div className="absolute top-16 left-2 md:left-8 w-12 h-12 md:w-24 md:h-24">
          <img 
            src={boyWithVr}
            alt="Boy with VR"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '0.6s', animationDuration: '3s'}}
          />
        </div>
        <div className="absolute top-20 right-2 md:right-8 w-12 h-12 md:w-24 md:h-24">
          <img 
            src={girlWithHeadphones}
            alt="Girl with Headphones"
            className="w-full h-full object-contain"
            style={{animation: 'sway 4s ease-in-out infinite', animationDelay: '1.3s'}}
          />
        </div>
        <div className="absolute bottom-0 right-1/3 w-16 h-16 md:w-28 md:h-28">
          <img 
            src={elohimLion}
            alt="Elohim Lion"
            className="w-full h-full object-contain"
            style={{animation: 'jump 3s ease-in-out infinite', animationDelay: '2s'}}
          />
        </div>
      </section>

      <ProductsSection showViewAllLink={false} />

      <Footer />
    </div>
  );
}