import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-light-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">
              Faith Meets Innovation. <span className="text-primary">Learning the Bible</span> Will Never Be the Same.
            </h1>
            <p className="text-xl text-text-secondary mb-8 leading-relaxed">
              IBLU is a revolutionary digital Bible learning platform powered by animation, adaptive technology, and Christ-centered teaching—for every age and stage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary text-white hover:bg-blue-700 transition-colors duration-200 shadow-lg text-lg px-8 py-4">
                Try IBLU Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-200 text-lg px-8 py-4"
              >
                Learn How It Works
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img 
              src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Family studying Bible together with technology" 
              className="rounded-2xl shadow-2xl w-full max-w-lg h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
