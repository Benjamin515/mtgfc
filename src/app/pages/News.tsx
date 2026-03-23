import { Link } from 'react-router';
import { Calendar, User } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockNews } from '../data/mockData';

export function News() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Latest News</h1>
          <p className="text-xl text-gray-300">
            Stay updated with the latest news, match reports, and announcements from Mitunguu United FC.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      {mockNews[0] && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Link to={`/news/${mockNews[0].id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div
                    className="h-96 bg-cover bg-center"
                    style={{ backgroundImage: `url(${mockNews[0].image})` }}
                  />
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className="bg-[#cc9f4b] text-[#23201e] w-fit mb-4">
                      Featured Story
                    </Badge>
                    <h2 className="text-3xl font-bold text-[#18355f] mb-4">
                      {mockNews[0].title}
                    </h2>
                    <p className="text-gray-700 mb-6">{mockNews[0].excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {new Date(mockNews[0].publishedDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={16} />
                        {mockNews[0].author}
                      </div>
                    </div>
                    <div className="mt-4">
                      <span className="text-[#cc9f4b] font-medium">Read Full Story →</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      {/* All News Articles */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#18355f] mb-8">All News & Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockNews.map((article) => (
              <Link key={article.id} to={`/news/${article.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${article.image})` }}
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">{article.category}</Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(article.publishedDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        {article.author}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 bg-gradient-to-r from-[#18355f] to-[#18355f]/90 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Never Miss an Update</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest news, match updates, and exclusive content directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              />
              <button className="px-6 py-3 bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e] rounded-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
