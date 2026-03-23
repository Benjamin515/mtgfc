import { Trophy } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { mockStandings } from '../data/mockData';

export function Standings() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Trophy size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">League Standings</h1>
          </div>
          <p className="text-xl text-gray-300">Meru County League - 2025/26 Season</p>
        </div>
      </section>

      {/* Standings Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-12">Pos</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead className="text-center">P</TableHead>
                    <TableHead className="text-center">W</TableHead>
                    <TableHead className="text-center">D</TableHead>
                    <TableHead className="text-center">L</TableHead>
                    <TableHead className="text-center">GF</TableHead>
                    <TableHead className="text-center">GA</TableHead>
                    <TableHead className="text-center">GD</TableHead>
                    <TableHead className="text-center">Pts</TableHead>
                    <TableHead>Form</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockStandings.map((team) => (
                    <TableRow
                      key={team.position}
                      className={
                        team.team === 'Mitunguu United'
                          ? 'bg-[#cc9f4b]/10 font-medium'
                          : ''
                      }
                    >
                      <TableCell>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            team.position === 1
                              ? 'bg-[#cc9f4b] text-white'
                              : team.position <= 3
                              ? 'bg-gray-200 text-gray-700'
                              : ''
                          }`}
                        >
                          {team.position}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {team.team === 'Mitunguu United' && (
                            <div className="w-6 h-6 bg-[#18355f] rounded-full flex items-center justify-center">
                              <span className="text-[#cc9f4b] text-xs font-bold">M</span>
                            </div>
                          )}
                          {team.team}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">{team.played}</TableCell>
                      <TableCell className="text-center">{team.won}</TableCell>
                      <TableCell className="text-center">{team.drawn}</TableCell>
                      <TableCell className="text-center">{team.lost}</TableCell>
                      <TableCell className="text-center">{team.goalsFor}</TableCell>
                      <TableCell className="text-center">{team.goalsAgainst}</TableCell>
                      <TableCell className="text-center">
                        {team.goalDifference > 0 && '+'}
                        {team.goalDifference}
                      </TableCell>
                      <TableCell className="text-center font-bold text-[#18355f]">
                        {team.points}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {team.form.map((result, index) => (
                            <div
                              key={index}
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                                result === 'W'
                                  ? 'bg-green-500'
                                  : result === 'D'
                                  ? 'bg-gray-400'
                                  : 'bg-red-500'
                              }`}
                            >
                              {result}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-600">
            <div>
              <span className="font-medium">P:</span> Played
            </div>
            <div>
              <span className="font-medium">W:</span> Won
            </div>
            <div>
              <span className="font-medium">D:</span> Drawn
            </div>
            <div>
              <span className="font-medium">L:</span> Lost
            </div>
            <div>
              <span className="font-medium">GF:</span> Goals For
            </div>
            <div>
              <span className="font-medium">GA:</span> Goals Against
            </div>
            <div>
              <span className="font-medium">GD:</span> Goal Difference
            </div>
            <div>
              <span className="font-medium">Pts:</span> Points
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#18355f] mb-8">Season Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-3xl font-bold text-[#18355f] mb-2">
                    {mockStandings[0].goalsFor}
                  </div>
                  <div className="text-gray-600">Goals Scored</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Highest in the league
                  </div>
                </div>
                <div className="text-4xl">⚽</div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-3xl font-bold text-[#18355f] mb-2">
                    {mockStandings[0].goalsAgainst}
                  </div>
                  <div className="text-gray-600">Goals Conceded</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Best defensive record
                  </div>
                </div>
                <div className="text-4xl">🛡️</div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-3xl font-bold text-[#18355f] mb-2">
                    {mockStandings[0].won}
                  </div>
                  <div className="text-gray-600">Victories</div>
                  <div className="text-sm text-gray-500 mt-1">
                    Out of {mockStandings[0].played} matches
                  </div>
                </div>
                <div className="text-4xl">🏆</div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
