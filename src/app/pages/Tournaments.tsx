import { Link } from 'react-router';
import { Calendar, MapPin, Trophy } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { mockTournaments } from '../data/mockData';

export function Tournaments() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Trophy size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Tournaments & Competitions</h1>
          </div>
          <p className="text-xl text-gray-300">
            Follow Mitunguu United in special tournaments and knockout competitions beyond the regular league.
          </p>
        </div>
      </section>

      {/* Tournaments List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            {mockTournaments.map((tournament) => (
              <Card key={tournament.id} className="overflow-hidden">
                <div className="bg-gradient-to-r from-[#18355f] to-[#18355f]/80 text-white p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{tournament.name}</h2>
                      <div className="flex items-center gap-4 text-sm text-gray-300">
                        <span>{tournament.type}</span>
                        <span>•</span>
                        <span>Organized by {tournament.organizer}</span>
                      </div>
                    </div>
                    <Badge
                      className={
                        tournament.status === 'ongoing'
                          ? 'bg-green-500'
                          : tournament.status === 'upcoming'
                          ? 'bg-blue-500'
                          : 'bg-gray-500'
                      }
                    >
                      {tournament.status.charAt(0).toUpperCase() + tournament.status.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>
                        {new Date(tournament.startDate).toLocaleDateString()} -{' '}
                        {new Date(tournament.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{tournament.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 mb-6">{tournament.description}</p>

                  {tournament.matches.length > 0 && (
                    <div>
                      <h3 className="font-bold text-lg text-[#18355f] mb-4">
                        Mitunguu United Fixtures
                      </h3>
                      <div className="space-y-3">
                        {tournament.matches.map((match) => (
                          <div
                            key={match.id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="font-medium">
                                {match.homeTeam} vs {match.awayTeam}
                              </div>
                              <div className="text-sm text-gray-600 mt-1">
                                {match.competition}
                              </div>
                            </div>
                            <div className="text-right text-sm text-gray-600">
                              <div>{new Date(match.date).toLocaleDateString()}</div>
                              <div>{match.time}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {tournament.status === 'upcoming' && tournament.matches.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-gray-600">
                        Fixtures will be announced soon. Stay tuned for updates!
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tournament History */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8">Past Tournament Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="font-bold text-lg mb-2">Betika Cup 2025</h3>
              <p className="text-gray-600 text-sm mb-3">
                Reached the semi-finals in a thrilling tournament.
              </p>
              <Badge variant="outline">Runner-up</Badge>
            </Card>
            <Card className="p-6">
              <div className="text-4xl mb-4">🥇</div>
              <h3 className="font-bold text-lg mb-2">Meru Unity Cup 2024</h3>
              <p className="text-gray-600 text-sm mb-3">
                Champions of the invitational tournament.
              </p>
              <Badge className="bg-[#cc9f4b] text-[#23201e]">Winner</Badge>
            </Card>
            <Card className="p-6">
              <div className="text-4xl mb-4">⚽</div>
              <h3 className="font-bold text-lg mb-2">County Champions League 2024</h3>
              <p className="text-gray-600 text-sm mb-3">
                Strong performance reaching the quarter-finals.
              </p>
              <Badge variant="outline">Quarter-finalist</Badge>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#18355f] mb-4">
            Support MTG United in All Competitions
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Be there for every match and cheer on our team as we compete for glory in multiple tournaments.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/tickets">
              <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                Get Match Tickets
              </Button>
            </Link>
            <Link to="/fixtures">
              <Button variant="outline">View All Fixtures</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
