import { Link } from 'react-router';
import { Target, Users, Trophy, Heart, ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function Club() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-[#18355f]/85" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">About Mitunguu United FC</h1>
            <p className="text-xl text-gray-200">
              Building champions on and off the field since our foundation. We are the Pride of Meru.
            </p>
          </div>
        </div>
      </section>

      {/* Club Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#18355f] mb-6">Our Story</h2>
            <div className="prose max-w-none text-gray-700 space-y-4">
              <p className="text-lg leading-relaxed">
                Mitunguu United Football Club is a community-based football team based in Mitunguu, Meru County, Kenya. Founded by passionate local football enthusiasts, the club has grown to become one of the most respected teams in the region.
              </p>
              <p className="leading-relaxed">
                Our club represents the spirit and determination of the Mitunguu community. We are committed to developing local talent, promoting sports education, and bringing pride to our region through competitive football.
              </p>
              <p className="leading-relaxed">
                Playing in the Meru County League, Mitunguu United has established itself as a formidable competitor, consistently challenging for top honors. Beyond the pitch, we are deeply involved in community initiatives, youth development programs, and grassroots football promotion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="p-8">
              <Target className="w-12 h-12 text-[#cc9f4b] mb-4" />
              <h3 className="text-2xl font-bold text-[#18355f] mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To develop world-class football talent from Mitunguu and Meru County, while fostering community unity, promoting healthy lifestyles, and creating opportunities for young people through sports.
              </p>
            </Card>
            <Card className="p-8">
              <Trophy className="w-12 h-12 text-[#cc9f4b] mb-4" />
              <h3 className="text-2xl font-bold text-[#18355f] mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become a leading football club in Kenya, recognized for excellence in performance, youth development, and community engagement, while maintaining our core values of integrity, teamwork, and dedication.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-lg mb-2">Teamwork</h3>
              <p className="text-gray-600 text-sm">
                We succeed together through collaboration and mutual support.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-bold text-lg mb-2">Excellence</h3>
              <p className="text-gray-600 text-sm">
                We strive for the highest standards in everything we do.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="font-bold text-lg mb-2">Dedication</h3>
              <p className="text-gray-600 text-sm">
                We are committed to continuous improvement and hard work.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="font-bold text-lg mb-2">Community</h3>
              <p className="text-gray-600 text-sm">
                We serve and give back to the community that supports us.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Club Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg">John Muriithi</h3>
              <p className="text-gray-600 mb-2">Club Chairman</p>
              <p className="text-sm text-gray-600">
                Leading the club's strategic vision and growth.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg">Mary Wanjiru</h3>
              <p className="text-gray-600 mb-2">General Manager</p>
              <p className="text-sm text-gray-600">
                Overseeing daily operations and club administration.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4" />
              <h3 className="font-bold text-lg">David Muthomi</h3>
              <p className="text-gray-600 mb-2">Technical Director</p>
              <p className="text-sm text-gray-600">
                Managing technical aspects and player development.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/club/history">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <Trophy className="w-10 h-10 text-[#cc9f4b] mb-4" />
                <h3 className="font-bold text-lg mb-2">Club History</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Explore our journey, achievements, and milestones.
                </p>
                <div className="flex items-center text-[#cc9f4b]">
                  Learn More <ArrowRight className="ml-2" size={18} />
                </div>
              </Card>
            </Link>
            <Link to="/sponsors">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <Heart className="w-10 h-10 text-[#cc9f4b] mb-4" />
                <h3 className="font-bold text-lg mb-2">Our Sponsors</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Meet the partners who make our success possible.
                </p>
                <div className="flex items-center text-[#cc9f4b]">
                  View Sponsors <ArrowRight className="ml-2" size={18} />
                </div>
              </Card>
            </Link>
            <Link to="/contact">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <Users className="w-10 h-10 text-[#cc9f4b] mb-4" />
                <h3 className="font-bold text-lg mb-2">Contact Us</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Get in touch with our team for inquiries and partnerships.
                </p>
                <div className="flex items-center text-[#cc9f4b]">
                  Contact <ArrowRight className="ml-2" size={18} />
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
