import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import boyWithVr from "@assets/BOY 1_1751177312599.png";
import girlWithHeadphones from "@assets/GIRL_1751177312601.png";
import elohimLion from "@assets/LION 1_1751181047999.png";

export default function Blog() {
  const featuredPost = {
    id: 1,
    title: "How Interactive Learning Transforms Bible Study",
    excerpt: "Discover how modern technology can make Scripture come alive for your family through engaging interactive experiences that bridge ancient wisdom with contemporary learning.",
    author: "Dr. Sarah Mitchell",
    date: "June 25, 2025",
    readTime: "8 min read",
    category: "Education",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Meet Elohim: Your Child's New Favorite Bible Teacher",
      excerpt: "Learn about our beloved lion character and how he guides children through biblical adventures with wisdom and joy.",
      author: "Character Design Team",
      date: "June 20, 2025",
      readTime: "3 min read",
      category: "Character Spotlight"
    },
    {
      id: 3,
      title: "Building Faith Together: The Power of Family Learning",
      excerpt: "Why learning Scripture together as a family creates stronger bonds and deeper understanding of God's word.",
      author: "Education Specialists",
      date: "June 15, 2025",
      readTime: "7 min read",
      category: "Family"
    },
    {
      id: 4,
      title: "The Science Behind Gamified Learning",
      excerpt: "Research shows that educational games improve retention by 75%. Here's how IBLU applies these principles to biblical education.",
      author: "Dr. Michael Chen",
      date: "June 10, 2025",
      readTime: "6 min read",
      category: "Research"
    },
    {
      id: 5,
      title: "Creating Safe Digital Spaces for Children",
      excerpt: "Our commitment to child safety includes advanced filtering, parental controls, and age-appropriate content guidelines.",
      author: "Safety Team",
      date: "June 5, 2025",
      readTime: "4 min read",
      category: "Safety"
    },
    {
      id: 6,
      title: "From Noah's Ark to AI: Technology in Biblical Education",
      excerpt: "Exploring the intersection of ancient stories and modern technology in creating memorable learning experiences.",
      author: "Tech Innovation Team",
      date: "May 30, 2025",
      readTime: "9 min read",
      category: "Technology"
    },
    {
      id: 7,
      title: "Parent's Guide: Making Screen Time Meaningful",
      excerpt: "Tips for parents on how to turn screen time into quality family time through purposeful digital content.",
      author: "Parenting Experts",
      date: "May 25, 2025",
      readTime: "5 min read",
      category: "Parenting"
    }
  ];

  const categories = ["All", "Education", "Family", "Technology", "Character Spotlight", "Research", "Safety", "Parenting"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 font-serif leading-tight">
            Faith & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Learning</span> Blog
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Insights, stories, and tips for bringing faith-based learning to life in your family.
          </p>
        </div>
        
        {/* Character Animations */}
        <div className="absolute top-16 left-4 md:left-8 w-18 h-18 md:w-24 md:h-24">
          <img 
            src={boyWithVr}
            alt="Boy with VR"
            className="w-full h-full object-contain animate-bounce"
            style={{animationDelay: '0.8s', animationDuration: '3s'}}
          />
        </div>
        <div className="absolute top-20 right-4 md:right-8 w-18 h-18 md:w-24 md:h-24">
          <img 
            src={girlWithHeadphones}
            alt="Girl with Headphones"
            className="w-full h-full object-contain"
            style={{animation: 'sway 4s ease-in-out infinite', animationDelay: '1.2s'}}
          />
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Featured Article</h2>
          <article className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-3xl p-4 md:p-8 shadow-xl border-2 border-purple-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
              <div>
                <div className="flex flex-wrap items-center text-xs sm:text-sm text-purple-600 mb-4 gap-2">
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full">{featuredPost.category}</span>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    <span className="mr-3">{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-3">{featuredPost.date}</span>
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">{featuredPost.title}</h2>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">{featuredPost.excerpt}</p>
                <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-full shadow-lg text-sm md:text-base">
                  Read Full Article <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
                </Button>
              </div>
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
                <div className="h-32 md:h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                  <span className="text-white text-lg md:text-2xl font-bold text-center">Featured Story</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 md:py-8 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6 text-center">Browse by Category</h3>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 md:px-6 py-1.5 md:py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-gray-700 rounded-full border border-blue-200 hover:from-blue-100 hover:to-purple-100 hover:scale-105 transition-all duration-300 text-sm md:text-base"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-12 md:py-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 md:mb-12 text-center">Recent Articles</h2>
          
          {/* Elohim Lion Animation */}
          <div className="absolute bottom-8 right-[-2%] md:right-[-8%] w-32 h-32 md:w-40 md:h-40">
            <img 
              src={elohimLion}
              alt="Elohim Lion"
              className="w-full h-full object-contain"
              style={{animation: 'jump 3.5s ease-in-out infinite', animationDelay: '2.5s'}}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl p-4 md:p-6 shadow-xl border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
                <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 mb-4 gap-2">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3 text-sm md:text-base">{post.excerpt}</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 gap-2">
                    <div className="flex items-center">
                      <User className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <Button size="sm" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-full text-xs md:text-sm self-start sm:self-auto">
                    Read <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Stay Updated</h2>
          <p className="text-xl text-gray-600 mb-8">
            Get the latest insights on faith-based learning delivered to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-full">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}