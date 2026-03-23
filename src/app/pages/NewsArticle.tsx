import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, User, Share2, Facebook, Twitter } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockNews } from '../data/mockData';

export function NewsArticle() {
  const { id } = useParams();
  const article = mockNews.find((a) => a.id === id);
  const relatedArticles = mockNews.filter((a) => a.id !== id).slice(0, 3);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
        <Link to="/news">
          <Button>Back to News</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Article Hero */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${article.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
          <div className="max-w-4xl text-white">
            <Link to="/news">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 mb-6">
                <ArrowLeft className="mr-2" size={18} />
                Back to News
              </Button>
            </Link>
            <Badge className="bg-[#cc9f4b] text-[#23201e] mb-4">{article.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-6 text-gray-300">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                {new Date(article.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <div className="flex items-center gap-2">
                <User size={18} />
                {article.author}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose max-w-none">
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">{article.excerpt}</p>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {article.content}
                </div>
              </div>

              {/* Tags */}
              <div className="mt-8 pt-8 border-t">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Share2 size={20} />
                  Share this article
                </h3>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm">
                    <Facebook size={16} className="mr-2" />
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm">
                    <Twitter size={16} className="mr-2" />
                    Twitter
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <Card className="p-6 mb-6 sticky top-24">
                <h3 className="font-bold text-lg mb-4 text-[#18355f]">Related Articles</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <Link key={related.id} to={`/news/${related.id}`}>
                      <div className="group">
                        <div
                          className="h-32 bg-cover bg-center rounded-lg mb-2"
                          style={{ backgroundImage: `url(${related.image})` }}
                        />
                        <h4 className="font-medium text-sm group-hover:text-[#cc9f4b] transition-colors line-clamp-2">
                          {related.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(related.publishedDate).toLocaleDateString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
