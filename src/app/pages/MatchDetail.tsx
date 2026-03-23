import { useParams, Link } from 'react-router';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockMatches } from '../data/mockData';

export function MatchDetail() {
  const { id } = useParams();
  const match = mockMatches.find((m) => m.id === id);

  if (!match) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Match Not Found</h1>
        <Link to="/fixtures">
          <Button>Back to Fixtures</Button>
        </Link>
      </div>
    );
  }

  const isCompleted = match.status === 'completed';

  return (
    <div>
      {/* Match Header */}
      <section className="bg-[#18355f] text-white py-12">
        <div className="container mx-auto px-4">
          <Link to="/fixtures">
            <Button variant="outline" className="border-white text-white hover:bg-white/10 mb-6">
              <ArrowLeft className="mr-2" size={18} />
              Back to Fixtures
            </Button>
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <Badge className="bg-[#cc9f4b] text-[#23201e]">{match.competition}</Badge>
            {isCompleted && <Badge variant="outline" className="border-white text-white">Full Time</Badge>}
            {match.status === 'scheduled' && <Badge variant="outline" className="border-white text-white">Upcoming</Badge>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-right">
              <h2 className="text-3xl font-bold mb-2">{match.homeTeam}</h2>
              {match.homeTeam === 'Mitunguu United' && (
                <Badge className="bg-[#cc9f4b] text-[#23201e]">Home</Badge>
              )}
            </div>
            <div className="text-center">
              {isCompleted ? (
                <>
                  <div className="text-6xl font-bold mb-2">
                    {match.homeScore} - {match.awayScore}
                  </div>
                  <div className="text-gray-300">Full Time</div>
                </>
              ) : (
                <>
                  <div className="text-5xl font-bold mb-2">VS</div>
                  <div className="text-gray-300">
                    {new Date(match.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-gray-300">{match.time}</div>
                </>
              )}
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold mb-2">{match.awayTeam}</h2>
              {match.awayTeam === 'Mitunguu United' && (
                <Badge className="bg-[#cc9f4b] text-[#23201e]">Away</Badge>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Match Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {isCompleted && match.events && (
                <Card className="p-6 mb-8">
                  <h3 className="text-xl font-bold text-[#18355f] mb-6">Match Events</h3>
                  <div className="space-y-4">
                    {match.events.map((event, index) => (
                      <div key={index} className="flex items-center gap-4 pb-4 border-b last:border-0">
                        <div className="w-16 text-center">
                          <div className="text-lg font-bold text-[#18355f]">{event.minute}'</div>
                        </div>
                        <div className="flex-1">
                          {event.type === 'goal' && (
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">⚽</span>
                                <span className="font-bold">Goal!</span>
                              </div>
                              <div className="text-gray-700">
                                {event.player}
                                {event.assistedBy && (
                                  <span className="text-sm text-gray-600">
                                    {' '}
                                    (Assist: {event.assistedBy})
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                          {event.type === 'yellow_card' && (
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">🟨</span>
                                <span className="font-bold">Yellow Card</span>
                              </div>
                              <div className="text-gray-700">{event.player}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {!isCompleted && (
                <Card className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-[#18355f] mb-4">
                    Match Preview Coming Soon
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Check back closer to match day for team news, predictions, and more.
                  </p>
                  <Link to="/tickets">
                    <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                      Buy Tickets for This Match
                    </Button>
                  </Link>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <h3 className="text-xl font-bold text-[#18355f] mb-4">Match Information</h3>
              <Card className="p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="text-[#cc9f4b] mt-1" size={20} />
                    <div>
                      <div className="text-sm text-gray-600">Date & Time</div>
                      <div className="font-medium">
                        {new Date(match.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      <div className="text-gray-700">{match.time}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-[#cc9f4b] mt-1" size={20} />
                    <div>
                      <div className="text-sm text-gray-600">Venue</div>
                      <div className="font-medium">{match.venue}</div>
                    </div>
                  </div>
                  {match.attendance && (
                    <div className="flex items-start gap-3">
                      <Users className="text-[#cc9f4b] mt-1" size={20} />
                      <div>
                        <div className="text-sm text-gray-600">Attendance</div>
                        <div className="font-medium">{match.attendance.toLocaleString()}</div>
                      </div>
                    </div>
                  )}
                  {match.referee && (
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-[#cc9f4b] rounded mt-1" />
                      <div>
                        <div className="text-sm text-gray-600">Referee</div>
                        <div className="font-medium">{match.referee}</div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {!isCompleted && (
                <Card className="p-6">
                  <h4 className="font-bold mb-4 text-[#18355f]">Get Tickets</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Don't miss this exciting match! Get your tickets now.
                  </p>
                  <Link to="/tickets">
                    <Button className="w-full bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                      Buy Tickets
                    </Button>
                  </Link>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
