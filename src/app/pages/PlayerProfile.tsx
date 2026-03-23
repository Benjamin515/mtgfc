import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockPlayers } from '../data/mockData';

export function PlayerProfile() {
  const { id } = useParams();
  const player = mockPlayers.find((p) => p.id === id);

  if (!player) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Player Not Found</h1>
        <Link to="/team">
          <Button>Back to Team</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${player.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
          <div className="text-white">
            <Link to="/team">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 mb-6">
                <ArrowLeft className="mr-2" size={18} />
                Back to Team
              </Button>
            </Link>
            <div className="flex items-end gap-6">
              <div className="w-24 h-24 bg-[#cc9f4b] rounded-full flex items-center justify-center">
                <span className="text-[#23201e] font-bold text-4xl">{player.jerseyNumber}</span>
              </div>
              <div>
                <h1 className="text-5xl font-bold mb-2">{player.name}</h1>
                <div className="flex items-center gap-4">
                  <Badge className="bg-[#cc9f4b] text-[#23201e]">{player.position}</Badge>
                  <span className="text-gray-300">Age: {player.age}</span>
                  <span className="text-gray-300">{player.nationality}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[#18355f] mb-6">Season Statistics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#18355f] mb-2">{player.appearances}</div>
                  <div className="text-sm text-gray-600">Appearances</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#18355f] mb-2">{player.goals}</div>
                  <div className="text-sm text-gray-600">Goals</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#18355f] mb-2">{player.assists}</div>
                  <div className="text-sm text-gray-600">Assists</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-[#18355f] mb-2">
                    {player.yellowCards}
                  </div>
                  <div className="text-sm text-gray-600">Yellow Cards</div>
                </Card>
              </div>

              {/* Biography */}
              <h2 className="text-2xl font-bold text-[#18355f] mb-4">Biography</h2>
              <Card className="p-6 mb-8">
                <p className="text-gray-700 leading-relaxed">{player.biography}</p>
              </Card>

              {/* Career Info */}
              <h2 className="text-2xl font-bold text-[#18355f] mb-4">Career Information</h2>
              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-gray-600">Joined Mitunguu United</span>
                    <span className="font-medium">
                      {new Date(player.joinDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                      })}
                    </span>
                  </div>
                  {player.previousClub && (
                    <div className="flex justify-between border-b pb-3">
                      <span className="text-gray-600">Previous Club</span>
                      <span className="font-medium">{player.previousClub}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-gray-600">Height</span>
                    <span className="font-medium">{player.height}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weight</span>
                    <span className="font-medium">{player.weight}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div>
              <h3 className="text-xl font-bold text-[#18355f] mb-4">Player Info</h3>
              <Card className="p-6 mb-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Full Name</div>
                    <div className="font-medium">{player.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Position</div>
                    <div className="font-medium">{player.position}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Jersey Number</div>
                    <div className="font-medium">#{player.jerseyNumber}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Nationality</div>
                    <div className="font-medium">{player.nationality}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Age</div>
                    <div className="font-medium">{player.age} years</div>
                  </div>
                </div>
              </Card>

              {/* Social Share */}
              <Card className="p-6">
                <h4 className="font-bold mb-4">Share Player Profile</h4>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Facebook
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Twitter
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
