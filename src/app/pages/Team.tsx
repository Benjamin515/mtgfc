import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockPlayers } from '../data/mockData';

export function Team() {
  const groupedPlayers = {
    Goalkeeper: mockPlayers.filter((p) => p.position === 'Goalkeeper'),
    Defender: mockPlayers.filter((p) => p.position === 'Defender'),
    Midfielder: mockPlayers.filter((p) => p.position === 'Midfielder'),
    Forward: mockPlayers.filter((p) => p.position === 'Forward'),
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-[#18355f]/80" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">Our Team</h1>
            <p className="text-xl text-gray-200">
              Meet the talented players who wear the Mitunguu United colors with pride.
            </p>
          </div>
        </div>
      </section>

      {/* Team Squad */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {Object.entries(groupedPlayers).map(([position, players]) => (
            <div key={position} className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-[#18355f]">{position}s</h2>
                <div className="flex-1 h-px bg-gray-300" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {players.map((player) => (
                  <Link key={player.id} to={`/team/player/${player.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div
                        className="h-64 bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${player.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <div className="flex items-end justify-between">
                            <div>
                              <h3 className="font-bold text-lg">{player.name}</h3>
                              <p className="text-sm text-gray-300">{player.position}</p>
                            </div>
                            <div className="w-12 h-12 bg-[#cc9f4b] rounded-full flex items-center justify-center">
                              <span className="text-[#23201e] font-bold text-xl">
                                {player.jerseyNumber}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>Age: {player.age}</span>
                          <span>Apps: {player.appearances}</span>
                          <span>Goals: {player.goals}</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coaching Staff */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8">Coaching Staff</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg text-center">Joseph Kariuki</h3>
              <p className="text-center text-gray-600">Head Coach</p>
              <p className="text-sm text-gray-600 mt-4 text-center">
                Experienced coach with over 15 years in football management.
              </p>
            </Card>
            <Card className="p-6">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg text-center">Peter Mwangi</h3>
              <p className="text-center text-gray-600">Assistant Coach</p>
              <p className="text-sm text-gray-600 mt-4 text-center">
                Former professional player specializing in tactical training.
              </p>
            </Card>
            <Card className="p-6">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg text-center">Dr. Sarah Njeri</h3>
              <p className="text-center text-gray-600">Team Doctor</p>
              <p className="text-sm text-gray-600 mt-4 text-center">
                Sports medicine specialist ensuring player health and recovery.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
