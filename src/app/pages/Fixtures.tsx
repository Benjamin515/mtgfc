import { useState } from 'react';
import { Link } from 'react-router';
import { Calendar } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockMatches } from '../data/mockData';

export function Fixtures() {
  const completedMatches = mockMatches.filter((m) => m.status === 'completed');
  const scheduledMatches = mockMatches.filter((m) => m.status === 'scheduled');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fixtures & Results</h1>
          <p className="text-xl text-gray-300">
            View all Mitunguu United matches, results, and upcoming fixtures.
          </p>
        </div>
      </section>

      {/* Fixtures List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="upcoming" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="upcoming">Upcoming Matches</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4 mt-6">
              {scheduledMatches.map((match) => (
                <Link key={match.id} to={`/fixtures/${match.id}`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <Badge>{match.competition}</Badge>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />
                        {new Date(match.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        - {match.time}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 items-center">
                      <div className="text-right">
                        <h3 className="font-bold text-lg">{match.homeTeam}</h3>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-400">VS</div>
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-lg">{match.awayTeam}</h3>
                      </div>
                    </div>
                    <div className="mt-4 text-center text-sm text-gray-600">
                      📍 {match.venue}
                    </div>
                  </Card>
                </Link>
              ))}
            </TabsContent>

            <TabsContent value="results" className="space-y-4 mt-6">
              {completedMatches.map((match) => (
                <Link key={match.id} to={`/fixtures/${match.id}`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline">{match.competition}</Badge>
                      <div className="text-sm text-gray-600">
                        {new Date(match.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 items-center">
                      <div className="text-right">
                        <h3 className="font-bold text-lg mb-1">{match.homeTeam}</h3>
                        {match.homeTeam === 'Mitunguu United' && (
                          <Badge className="bg-[#18355f]">Home</Badge>
                        )}
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-[#18355f]">
                          {match.homeScore} - {match.awayScore}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Full Time</div>
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-lg mb-1">{match.awayTeam}</h3>
                        {match.awayTeam === 'Mitunguu United' && (
                          <Badge className="bg-[#18355f]">Away</Badge>
                        )}
                      </div>
                    </div>
                    {match.attendance && (
                      <div className="mt-4 text-center text-sm text-gray-600">
                        Attendance: {match.attendance.toLocaleString()}
                      </div>
                    )}
                  </Card>
                </Link>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
