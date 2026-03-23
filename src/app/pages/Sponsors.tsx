import { Handshake, Mail } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockSponsors } from '../data/mockData';

export function Sponsors() {
  const groupedSponsors = {
    title: mockSponsors.filter((s) => s.category === 'title'),
    main: mockSponsors.filter((s) => s.category === 'main'),
    official: mockSponsors.filter((s) => s.category === 'official'),
    partner: mockSponsors.filter((s) => s.category === 'partner'),
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Handshake size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Our Sponsors</h1>
          </div>
          <p className="text-xl text-gray-300">
            Proud partners supporting Mitunguu United FC's journey to excellence.
          </p>
        </div>
      </section>

      {/* Title Sponsors */}
      {groupedSponsors.title.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Title Sponsor</h2>
            {groupedSponsors.title.map((sponsor) => (
              <Card key={sponsor.id} className="p-12 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div
                    className="h-48 bg-cover bg-center rounded-lg"
                    style={{ backgroundImage: `url(${sponsor.logo})` }}
                  />
                  <div>
                    <Badge className="bg-[#cc9f4b] text-[#23201e] mb-4">Title Sponsor</Badge>
                    <h3 className="text-3xl font-bold text-[#18355f] mb-4">{sponsor.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{sponsor.description}</p>
                    {sponsor.website && (
                      <Button className="mt-6" variant="outline">
                        Visit Website
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Main Sponsors */}
      {groupedSponsors.main.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Main Sponsors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {groupedSponsors.main.map((sponsor) => (
                <Card key={sponsor.id} className="p-8">
                  <div
                    className="h-32 bg-cover bg-center rounded-lg mb-4"
                    style={{ backgroundImage: `url(${sponsor.logo})` }}
                  />
                  <Badge className="bg-[#18355f] mb-3">Main Sponsor</Badge>
                  <h3 className="text-xl font-bold text-[#18355f] mb-3">{sponsor.name}</h3>
                  <p className="text-gray-700 text-sm">{sponsor.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Official Sponsors */}
      {groupedSponsors.official.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
              Official Sponsors
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {groupedSponsors.official.map((sponsor) => (
                <Card key={sponsor.id} className="p-6">
                  <div
                    className="h-24 bg-cover bg-center rounded-lg mb-4"
                    style={{ backgroundImage: `url(${sponsor.logo})` }}
                  />
                  <Badge variant="outline" className="mb-2">
                    Official Sponsor
                  </Badge>
                  <h3 className="font-bold text-lg mb-2">{sponsor.name}</h3>
                  <p className="text-gray-600 text-sm">{sponsor.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sponsorship Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
            Why Sponsor Mitunguu United?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="font-bold text-lg mb-2">Community Reach</h3>
              <p className="text-gray-600 text-sm">
                Connect with thousands of passionate fans across Meru County and beyond.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">📺</div>
              <h3 className="font-bold text-lg mb-2">Brand Visibility</h3>
              <p className="text-gray-600 text-sm">
                Prominent logo placement on jerseys, stadium, and digital platforms.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-lg mb-2">Social Impact</h3>
              <p className="text-gray-600 text-sm">
                Support grassroots football and youth development in the community.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
            Sponsorship Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Title Sponsor</h3>
              <div className="text-2xl font-bold text-[#18355f] mb-4">Premium</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Primary logo on jerseys</li>
                <li>• Stadium naming rights</li>
                <li>• VIP match day access</li>
                <li>• Exclusive partnership rights</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Main Sponsor</h3>
              <div className="text-2xl font-bold text-[#18355f] mb-4">Gold</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Logo on jerseys</li>
                <li>• Digital promotion</li>
                <li>• Match day branding</li>
                <li>• Social media features</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Official Sponsor</h3>
              <div className="text-2xl font-bold text-[#18355f] mb-4">Silver</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Website listing</li>
                <li>• Stadium signage</li>
                <li>• Social media mentions</li>
                <li>• Community events</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Partner</h3>
              <div className="text-2xl font-bold text-[#18355f] mb-4">Bronze</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Website logo</li>
                <li>• Digital recognition</li>
                <li>• Newsletter features</li>
                <li>• Event tickets</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact for Sponsorship */}
      <section className="py-16 bg-[#18355f] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Become a Partner</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our family of partners and help us build a brighter future for football in Meru County.
          </p>
          <Button size="lg" className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
            <Mail className="mr-2" size={20} />
            Contact Sponsorship Team
          </Button>
        </div>
      </section>
    </div>
  );
}
