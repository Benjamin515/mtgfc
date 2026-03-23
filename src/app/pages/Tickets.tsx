import { Ticket, Calendar, MapPin, Users, CreditCard } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockMatches } from '../data/mockData';

export function Tickets() {
  const upcomingMatches = mockMatches.filter((m) => m.status === 'scheduled');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Ticket size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Match Tickets</h1>
          </div>
          <p className="text-xl text-gray-300">
            Get your tickets for upcoming Mitunguu United matches.
          </p>
        </div>
      </section>

      {/* Ticket Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Ticket Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎫</div>
                <h3 className="text-xl font-bold mb-2">General Admission</h3>
                <div className="text-3xl font-bold text-[#18355f] mb-4">KSh 200</div>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>Standing area access</li>
                  <li>Standard match day experience</li>
                  <li>Available for all home matches</li>
                </ul>
                <Button variant="outline" className="w-full">Select</Button>
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#cc9f4b]">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#cc9f4b] text-[#23201e]">
                Popular
              </Badge>
              <div className="text-center">
                <div className="text-4xl mb-4">💺</div>
                <h3 className="text-xl font-bold mb-2">Seated</h3>
                <div className="text-3xl font-bold text-[#18355f] mb-4">KSh 500</div>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>Reserved seating</li>
                  <li>Better viewing angle</li>
                  <li>Covered stand access</li>
                </ul>
                <Button className="w-full bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                  Select
                </Button>
              </div>
            </Card>

            <Card className="p-8">
              <div className="text-center">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-xl font-bold mb-2">VIP</h3>
                <div className="text-3xl font-bold text-[#18355f] mb-4">KSh 1,500</div>
                <ul className="text-sm text-gray-600 space-y-2 mb-6">
                  <li>Premium seating</li>
                  <li>VIP lounge access</li>
                  <li>Refreshments included</li>
                </ul>
                <Button variant="outline" className="w-full">Select</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8">Available Matches</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            {upcomingMatches.map((match) => (
              <Card key={match.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge>{match.competition}</Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Tickets Available
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 items-center mb-4">
                      <div className="text-right">
                        <h3 className="font-bold">{match.homeTeam}</h3>
                      </div>
                      <div className="text-center text-2xl font-bold text-gray-400">VS</div>
                      <div className="text-left">
                        <h3 className="font-bold">{match.awayTeam}</h3>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {new Date(match.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <span>⏰</span>
                        {match.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {match.venue}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e] min-w-[140px]">
                      Buy Tickets
                    </Button>
                    <Button variant="outline" className="min-w-[140px]">View Details</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Season Tickets */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="p-12 bg-gradient-to-r from-[#18355f] to-[#18355f]/90 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Season Tickets Available</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Save up to 30% by purchasing a season ticket. Get guaranteed entry to all home matches and exclusive benefits.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                View Season Tickets
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Ticket Info */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Ticketing Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <CreditCard className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold mb-2">Payment Methods</h3>
              <p className="text-sm text-gray-600">M-Pesa, Card, or Cash at Gate</p>
            </Card>
            <Card className="p-6 text-center">
              <Ticket className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold mb-2">Digital Tickets</h3>
              <p className="text-sm text-gray-600">QR code sent via SMS/Email</p>
            </Card>
            <Card className="p-6 text-center">
              <Users className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold mb-2">Group Bookings</h3>
              <p className="text-sm text-gray-600">Discounts for groups of 10+</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4 text-4xl">👶</div>
              <h3 className="font-bold mb-2">Family Friendly</h3>
              <p className="text-sm text-gray-600">Children under 12 get 50% off</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
