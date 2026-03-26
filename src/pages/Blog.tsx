import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  { title: "The Complete Guide to Creating a Safe Home Environment for Seniors", description: "Learn essential home modifications and safety tips to prevent falls and accidents while maintaining independence for elderly family members.", category: "Safety", date: "January 15, 2024", readTime: "8 min read", image: "/images/blog-safety.jpg", slug: "1" },
  { title: "Understanding Alzheimer's Disease: A Comprehensive Family Guide", description: "A detailed guide to understanding Alzheimer's disease, its stages, symptoms, and how families can provide the best support and care.", category: "Health & Wellness", date: "January 12, 2024", readTime: "12 min read", image: "/images/blog-alzheimers.jpg", slug: "2" },
  { title: "The Power of Companion Care: Combating Loneliness in Seniors", description: "Discover how companion care services can significantly improve quality of life, provide emotional support, and reduce social isolation.", category: "Mental Health", date: "January 10, 2024", readTime: "6 min read", image: "/images/blog-companion.jpg", slug: "3" },
  { title: "Nutrition Essentials: Healthy Eating for Seniors", description: "Learn about important dietary considerations, meal planning strategies, and nutritional needs specific to older adults.", category: "Nutrition", date: "January 8, 2024", readTime: "7 min read", image: "/images/blog-nutrition.jpg", slug: "4" },
  { title: "Respite Care: Essential Support for Family Caregivers", description: "Understanding the importance of respite care and how it can help prevent caregiver burnout while ensuring continuous quality care.", category: "Family Support", date: "January 5, 2024", readTime: "5 min read", image: "/images/blog-respite.jpg", slug: "5" },
  { title: "Exercise and Physical Activity for Seniors: Staying Active and Independent", description: "Discover safe and effective exercise strategies for seniors that can improve strength, balance, flexibility, and overall health.", category: "Health & Wellness", date: "January 3, 2024", readTime: "9 min read", image: "/images/facility-care.jpg", slug: "6" },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Care Tips & Insights</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Stay informed with our latest articles on home care, health tips, and family support strategies.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => (
              <Link key={a.slug} to={`/blog/${a.slug}`} className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="text-primary font-medium">{a.category}</span>
                    <span>{a.date}</span>
                    <span>{a.readTime}</span>
                  </div>
                  <h3 className="font-heading font-semibold mb-2 group-hover:text-primary transition-colors">{a.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{a.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
