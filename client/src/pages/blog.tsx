import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "How Interactive Learning Transforms Bible Study",
      excerpt: "Discover how modern technology can make Scripture come alive for your family through engaging interactive experiences.",
      author: "IFS Team",
      date: "June 25, 2025",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Meet Elohim: Your Child's New Favorite Bible Teacher",
      excerpt: "Learn about our beloved lion character and how he guides children through biblical adventures with wisdom and joy.",
      author: "Character Design Team",
      date: "June 20, 2025",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "Building Faith Together: The Power of Family Learning",
      excerpt: "Why learning Scripture together as a family creates stronger bonds and deeper understanding of God's word.",
      author: "Education Specialists",
      date: "June 15, 2025",
      readTime: "7 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 font-serif">
            Faith & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Learning</span> Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Insights, stories, and tips for bringing faith-based learning to life in your family.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl p-8 shadow-xl border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <User className="w-4 h-4 mr-2" />
                  <span className="mr-4">{post.author}</span>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{post.title}</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">{post.excerpt}</p>
                <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-2 rounded-full">
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}