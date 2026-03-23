import { useState } from 'react';
import { Heart, Users, Trophy, Gift, MessageSquare } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';

export function Fans() {
  const [selectedPoll, setSelectedPoll] = useState<string | null>(null);

  const polls = [
    {
      id: '1',
      question: 'Who was your Player of the Match vs Tigania Rangers?',
      options: [
        { name: 'Michael Muriuki', votes: 45 },
        { name: 'James Kimathi', votes: 35 },
        { name: 'Patrick Kariuki', votes: 15 },
        { name: 'John Mwenda', votes: 5 },
      ],
    },
    {
      id: '2',
      question: 'What will be the result of our next match?',
      options: [
        { name: 'Win', votes: 70 },
        { name: 'Draw', votes: 20 },
        { name: 'Loss', votes: 10 },
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Heart size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Fan Zone</h1>
          </div>
          <p className="text-xl text-gray-300">
            Join the MTG United family and connect with fellow supporters.
          </p>
        </div>
      </section>

      {/* Fan Membership */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8">Become a Fan Member</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-8 border-2 hover:border-[#cc9f4b] transition-colors">
              <div className="text-center">
                <Badge variant="outline" className="mb-4">Basic</Badge>
                <div className="text-4xl font-bold text-[#18355f] mb-2">Free</div>
                <p className="text-gray-600 mb-6">For casual fans</p>
                <ul className="space-y-3 text-sm text-left mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Newsletter updates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Access to fan polls</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Community forum access</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">Sign Up Free</Button>
              </div>
            </Card>

            <Card className="p-8 border-2 border-[#cc9f4b] relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#cc9f4b] text-[#23201e]">
                Most Popular
              </Badge>
              <div className="text-center">
                <Badge className="mb-4 bg-[#18355f]">Premium</Badge>
                <div className="text-4xl font-bold text-[#18355f] mb-2">KSh 500</div>
                <p className="text-gray-600 mb-6">Per season</p>
                <ul className="space-y-3 text-sm text-left mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>All Basic features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>10% discount on tickets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Exclusive merchandise offers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Member-only events</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Digital membership card</span>
                  </li>
                </ul>
                <Button className="w-full bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                  Join Premium
                </Button>
              </div>
            </Card>

            <Card className="p-8 border-2 hover:border-[#cc9f4b] transition-colors">
              <div className="text-center">
                <Badge className="mb-4 bg-[#18355f]">VIP</Badge>
                <div className="text-4xl font-bold text-[#18355f] mb-2">KSh 2,000</div>
                <p className="text-gray-600 mb-6">Per season</p>
                <ul className="space-y-3 text-sm text-left mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>All Premium features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Priority ticket access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Meet & greet with players</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>VIP lounge access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Signed merchandise</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">Join VIP</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="polls">
            <TabsList className="mb-8">
              <TabsTrigger value="polls">Fan Polls</TabsTrigger>
              <TabsTrigger value="predictions">Match Predictions</TabsTrigger>
              <TabsTrigger value="photos">Fan Photos</TabsTrigger>
            </TabsList>

            <TabsContent value="polls">
              <div className="max-w-4xl mx-auto space-y-6">
                {polls.map((poll) => {
                  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
                  return (
                    <Card key={poll.id} className="p-6">
                      <h3 className="font-bold text-lg mb-6">{poll.question}</h3>
                      <div className="space-y-4">
                        {poll.options.map((option) => {
                          const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
                          return (
                            <div key={option.name}>
                              <div className="flex justify-between mb-2">
                                <span className="font-medium">{option.name}</span>
                                <span className="text-gray-600">{percentage.toFixed(0)}%</span>
                              </div>
                              <Progress value={percentage} className="h-3" />
                            </div>
                          );
                        })}
                      </div>
                      {!selectedPoll && (
                        <Button
                          className="mt-6 w-full"
                          variant="outline"
                          onClick={() => setSelectedPoll(poll.id)}
                        >
                          Vote Now
                        </Button>
                      )}
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="predictions">
              <div className="max-w-4xl mx-auto">
                <Card className="p-8 text-center">
                  <Trophy className="w-16 h-16 text-[#cc9f4b] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#18355f] mb-4">
                    Weekly Prediction Challenge
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Predict match results and compete with other fans. Top predictors win exclusive prizes!
                  </p>
                  <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                    Join Challenge
                  </Button>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="photos">
              <div className="max-w-4xl mx-auto">
                <Card className="p-8 text-center">
                  <MessageSquare className="w-16 h-16 text-[#cc9f4b] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#18355f] mb-4">
                    Share Your Fan Experience
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Upload your photos from matches and events. The best submissions get featured on our social media!
                  </p>
                  <Button variant="outline">Upload Photo</Button>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Fan Community */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8">Join Our Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Users className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">5,000+</h3>
              <p className="text-gray-600">Active Fan Members</p>
            </Card>
            <Card className="p-6 text-center">
              <Heart className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">1,250</h3>
              <p className="text-gray-600">Average Match Attendance</p>
            </Card>
            <Card className="p-6 text-center">
              <Gift className="w-12 h-12 text-[#cc9f4b] mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">50+</h3>
              <p className="text-gray-600">Exclusive Events This Season</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
