import { Link } from 'react-router';
import { Calendar, Trophy, Users, Newspaper, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockMatches, mockNews, mockStandings } from '../data/mockData';

export function Home() {
  const upcomingMatch = mockMatches.find((m) => m.status === 'scheduled');
  const latestNews = mockNews.slice(0, 3);
  const topStanding = mockStandings[0];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[600px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#18355f]/95 to-[#18355f]/70" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 bg-[#cc9f4b] text-[#23201e] px-4 py-2 rounded-full mb-6">
              <Trophy size={20} />
              <span className="font-medium">Top of the League</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Pride of Meru County
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Mitunguu United FC - Building champions on and off the field. Join us in our journey
              to football excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/tickets">
                <Button size="lg" className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                  Get Tickets
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/team">
                <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white/10">
                  Meet the Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#18355f] text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-[#cc9f4b]">{topStanding.position}</div>
              <div className="text-sm text-gray-300 mt-1">League Position</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#cc9f4b]">{topStanding.points}</div>
              <div className="text-sm text-gray-300 mt-1">Points</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#cc9f4b]">{topStanding.won}</div>
              <div className="text-sm text-gray-300 mt-1">Wins</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#cc9f4b]">{topStanding.goalsFor}</div>
              <div className="text-sm text-gray-300 mt-1">Goals Scored</div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Match */}
      {upcomingMatch && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <Badge className="bg-[#cc9f4b] text-[#23201e] mb-4">Next Match</Badge>
              <h2 className="text-3xl font-bold text-[#18355f]">Upcoming Fixture</h2>
            </div>
            <Card className="max-w-4xl mx-auto p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-center">
                  <div className="w-20 h-20 bg-[#18355f] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#cc9f4b] text-2xl font-bold">MTG</span>
                  </div>
                  <h3 className="text-xl font-bold">{upcomingMatch.homeTeam}</h3>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">{upcomingMatch.competition}</div>
                  <div className="text-3xl font-bold text-[#18355f] mb-2">VS</div>
                  <div className="text-sm text-gray-600">
                    {new Date(upcomingMatch.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-sm text-gray-600">{upcomingMatch.time}</div>
                  <div className="text-sm text-gray-600 mt-2">📍 {upcomingMatch.venue}</div>
                </div>
                <div className="flex-1 text-center">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-gray-600 text-sm font-bold">AWAY</span>
                  </div>
                  <h3 className="text-xl font-bold">{upcomingMatch.awayTeam}</h3>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Link to="/tickets">
                  <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                    Buy Tickets Now
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Latest News */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[#18355f]">Latest News</h2>
              <p className="text-gray-600 mt-2">Stay updated with the latest from Mitunguu United</p>
            </div>
            <Link to="/news">
              <Button variant="outline" className="hidden md:flex">
                View All News
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.map((article) => (
              <Link key={article.id} to={`/news/${article.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${article.image})` }}
                  />
                  <div className="p-6">
                    <Badge className="mb-3">{article.category}</Badge>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{new Date(article.publishedDate).toLocaleDateString()}</span>
                      <span className="text-[#cc9f4b] font-medium">Read More →</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/news">
              <Button variant="outline">
                View All News
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/fixtures">
              <Card className="p-6 hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-[#18355f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-[#cc9f4b]" size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Fixtures & Results</h3>
                <p className="text-gray-600 text-sm">View all matches and results</p>
              </Card>
            </Link>
            <Link to="/standings">
              <Card className="p-6 hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-[#18355f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="text-[#cc9f4b]" size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">League Standings</h3>
                <p className="text-gray-600 text-sm">Check the league table</p>
              </Card>
            </Link>
            <Link to="/team">
              <Card className="p-6 hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-[#18355f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-[#cc9f4b]" size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Our Team</h3>
                <p className="text-gray-600 text-sm">Meet our players and staff</p>
              </Card>
            </Link>
            <Link to="/media">
              <Card className="p-6 hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-[#18355f] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Newspaper className="text-[#cc9f4b]" size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">Media Gallery</h3>
                <p className="text-gray-600 text-sm">Photos and videos</p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#18355f] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the MTG United Family</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Support your local team and be part of something special. Get exclusive updates, match
            tickets, and official merchandise.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/fans">
              <Button size="lg" className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                Become a Fan Member
              </Button>
            </Link>
            <Link to="/shop">
              <Button size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white/10">
                Visit Official Shop
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
