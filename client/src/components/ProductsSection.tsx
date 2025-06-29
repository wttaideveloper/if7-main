import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import elohimMagnetImage from "@assets/LION 1_1751181047999.png";
import notebookImage from "@assets/3RD SEC IMG_1751177424163.png";

export default function ProductsSection() {
  const products = [
    {
      id: 1,
      name: "ELOHIM T-Shirt",
      price: 24.99,
      originalPrice: 29.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      rating: 4.8,
      reviews: 156,
      description: "Premium cotton t-shirt featuring Elohim the Lion design"
    },
    {
      id: 2,
      name: "ELOHIM Baseball Cap",
      price: 19.99,
      originalPrice: 24.99,
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
      rating: 4.9,
      reviews: 89,
      description: "Adjustable cap with embroidered Elohim logo"
    },
    {
      id: 3,
      name: "ELOHIM Fridge Magnets",
      price: 12.99,
      originalPrice: 15.99,
      image: elohimMagnetImage,
      rating: 4.7,
      reviews: 203,
      description: "Set of 6 colorful Elohim character magnets"
    },
    {
      id: 4,
      name: "ELOHIM Hoodie",
      price: 39.99,
      originalPrice: 49.99,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
      rating: 4.9,
      reviews: 127,
      description: "Cozy fleece hoodie with large Elohim print"
    },
    {
      id: 5,
      name: "ELOHIM Water Bottle",
      price: 16.99,
      originalPrice: 21.99,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
      rating: 4.6,
      reviews: 94,
      description: "Stainless steel bottle with inspirational verses"
    },
    {
      id: 6,
      name: "ELOHIM Notebook",
      price: 14.99,
      originalPrice: 18.99,
      image: notebookImage,
      rating: 4.8,
      reviews: 76,
      description: "Journal with Bible study prompts and Elohim artwork"
    }
  ];

  const handleOrder = (productName: string, price: number) => {
    // This would typically integrate with a payment system
    alert(`Ordering ${productName} for $${price}. Payment integration coming soon!`);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            ELOHIM <span className="text-purple-600">MERCHANDISE</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Show your faith with premium ELOHIM merchandise. Wear your beliefs proudly and share the message of hope!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden group">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  SALE
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-black text-gray-900">{product.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-black text-purple-600">${product.price}</span>
                    <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
                
                <Button 
                  onClick={() => handleOrder(product.name, product.price)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Place Order
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-black mb-4">Free Shipping on Orders Over $50!</h3>
            <p className="text-lg opacity-90 mb-6">
              Join thousands of believers worldwide spreading the message of faith through ELOHIM merchandise.
            </p>
            <Button 
              className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
            >
              View All Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}