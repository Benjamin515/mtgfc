import { Trophy, Star, Award } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function History() {
  const timeline = [
    {
      year: '2018',
      title: 'Club Foundation',
      description:
        'Mitunguu United FC was established by a group of passionate football enthusiasts from the Mitunguu community.',
      icon: '🏁',
    },
    {
      year: '2019',
      title: 'First Season',
      description:
        'Competed in the Meru County Division Two League, finishing in a respectable 4th position.',
      icon: '⚽',
    },
    {
      year: '2020',
      title: 'Promotion to Division One',
      description:
        'Won the Division Two championship and earned promotion to Division One.',
      icon: '🏆',
      highlight: true,
    },
    {
      year: '2021',
      title: 'First Trophy',
      description: 'Won the Meru Unity Cup, our first major tournament victory.',
      icon: '🥇',
      highlight: true,
    },
    {
      year: '2022',
      title: 'Youth Academy Launch',
      description:
        'Established our youth academy to develop local talent and invest in the future.',
      icon: '👦',
    },
    {
      year: '2023',
      title: 'Mitunguu Stadium Upgrade',
      description:
        'Our home stadium underwent major renovations, improving facilities for players and fans.',
      icon: '🏟️',
    },
    {
      year: '2024',
      title: 'League Runners-Up',
      description:
        'Finished second in the Meru County League, our highest league position to date.',
      icon: '🥈',
      highlight: true,
    },
    {
      year: '2025-26',
      title: 'Current Season - Top of the Table',
      description:
        'Currently leading the Meru County League and competing in multiple tournaments.',
      icon: '⭐',
      highlight: true,
    },
  ];

  const achievements = [
    {
      title: 'Meru Unity Cup',
      year: '2021, 2024',
      type: 'Winner',
    },
    {
      title: 'Meru County Division Two',
      year: '2020',
      type: 'Champions',
    },
    {
      title: 'Meru County League',
      year: '2024',
      type: 'Runners-Up',
    },
    {
      title: 'Betika Cup',
      year: '2025',
      type: 'Semi-Finalist',
    },
  ];

  const legends = [
    {
      name: 'Joseph Njiru',
      role: 'Founding Captain',
      description: 'Led the team during its formative years and scored 67 goals.',
    },
    {
      name: 'Peter Kimathi',
      role: 'All-time Top Scorer',
      description: 'Holds the club record with 89 goals across all competitions.',
    },
    {
      name: 'Samuel Mwenda',
      role: 'Most Appearances',
      description: 'Made 156 appearances, a testament to his loyalty and consistency.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Trophy size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Club History</h1>
          </div>
          <p className="text-xl text-gray-300">
            A journey of passion, dedication, and community pride.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-12 text-center">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            {timeline.map((event, index) => (
              <div key={event.year} className="relative pl-8 pb-12 last:pb-0">
                {/* Timeline line */}
                {index !== timeline.length - 1 && (
                  <div className="absolute left-[15px] top-8 w-0.5 h-full bg-gray-300" />
                )}

                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    event.highlight
                      ? 'bg-[#cc9f4b] text-[#23201e]'
                      : 'bg-gray-300 text-gray-700'
                  }`}
                >
                  <div className="text-lg">{event.icon}</div>
                </div>

                {/* Content */}
                <Card className={`p-6 ${event.highlight ? 'border-2 border-[#cc9f4b]' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={event.highlight ? 'bg-[#cc9f4b] text-[#23201e]' : ''}>
                      {event.year}
                    </Badge>
                    {event.highlight && <Star className="text-[#cc9f4b]" size={20} />}
                  </div>
                  <h3 className="text-xl font-bold text-[#18355f] mb-2">{event.title}</h3>
                  <p className="text-gray-700">{event.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
            Honours & Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4">
                  <Award className="text-[#cc9f4b] flex-shrink-0" size={32} />
                  <div>
                    <h3 className="font-bold text-lg mb-1">{achievement.title}</h3>
                    <Badge className="bg-[#18355f] mb-2">{achievement.type}</Badge>
                    <p className="text-gray-600 text-sm">{achievement.year}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Club Legends */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Club Legends</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {legends.map((legend, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-[#18355f] to-[#cc9f4b] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Star className="text-white" size={40} />
                </div>
                <h3 className="font-bold text-lg mb-1">{legend.name}</h3>
                <p className="text-[#cc9f4b] font-medium mb-3">{legend.role}</p>
                <p className="text-gray-600 text-sm">{legend.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
            All-Time Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-[#18355f] mb-2">280+</div>
              <div className="text-gray-600 text-sm">Matches Played</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-[#18355f] mb-2">156</div>
              <div className="text-gray-600 text-sm">Victories</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-[#18355f] mb-2">420+</div>
              <div className="text-gray-600 text-sm">Goals Scored</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-[#18355f] mb-2">4</div>
              <div className="text-gray-600 text-sm">Trophies Won</div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
