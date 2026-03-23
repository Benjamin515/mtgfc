import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

export function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">
            Get in touch with Mitunguu United FC for inquiries, partnerships, or support.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-[#18355f] mb-6">Get In Touch</h2>

              <Card className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#cc9f4b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#cc9f4b]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Visit Us</h3>
                    <p className="text-gray-600 text-sm">
                      Mitunguu Stadium
                      <br />
                      Mitunguu Town
                      <br />
                      Meru County, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#cc9f4b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#cc9f4b]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Call Us</h3>
                    <p className="text-gray-600 text-sm">
                      +254 700 000 000
                      <br />
                      +254 720 000 000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#cc9f4b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#cc9f4b]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Email Us</h3>
                    <p className="text-gray-600 text-sm">
                      info@mitunguuunited.com
                      <br />
                      tickets@mitunguuunited.com
                      <br />
                      sponsorship@mitunguuunited.com
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#18355f] to-[#18355f]/90 text-white">
                <h3 className="font-bold mb-3">Office Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/20">
                    <span>Match Days:</span>
                    <span>Extended Hours</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-[#18355f] mb-6">Send Us a Message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Enter your name" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your@email.com" className="mt-2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+254 700 000 000" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Input id="subject" placeholder="What is this regarding?" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      className="w-full mt-2 px-3 py-2 border rounded-md bg-white"
                    >
                      <option>General Inquiry</option>
                      <option>Ticketing</option>
                      <option>Sponsorship</option>
                      <option>Media & Press</option>
                      <option>Youth Academy</option>
                      <option>Partnerships</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      className="mt-2 min-h-[150px]"
                    />
                  </div>

                  <Button className="w-full bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]" size="lg">
                    <Send className="mr-2" size={20} />
                    Send Message
                  </Button>

                  <p className="text-sm text-gray-600 text-center">
                    We typically respond within 24-48 hours during business days.
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">
            Contact Departments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Ticketing Office</h3>
              <p className="text-gray-600 text-sm mb-3">
                For match tickets, season passes, and group bookings.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> tickets@mitunguuunited.com
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Sponsorship & Partnerships</h3>
              <p className="text-gray-600 text-sm mb-3">
                For sponsorship opportunities and business partnerships.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> sponsorship@mitunguuunited.com
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Media & Press</h3>
              <p className="text-gray-600 text-sm mb-3">
                For press inquiries, interviews, and media accreditation.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> media@mitunguuunited.com
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Youth Academy</h3>
              <p className="text-gray-600 text-sm mb-3">
                For youth program information and talent scouting.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> academy@mitunguuunited.com
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Merchandise Shop</h3>
              <p className="text-gray-600 text-sm mb-3">
                For official merchandise inquiries and orders.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> shop@mitunguuunited.com
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">Fan Membership</h3>
              <p className="text-gray-600 text-sm mb-3">
                For fan club membership and supporter inquiries.
              </p>
              <p className="text-sm">
                <strong>Email:</strong> fans@mitunguuunited.com
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Find Us</h2>
          <Card className="overflow-hidden">
            <div className="bg-gray-200 h-96 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <MapPin size={48} className="mx-auto mb-4" />
                <p className="font-medium">Mitunguu Stadium</p>
                <p className="text-sm">Mitunguu, Meru County, Kenya</p>
                <p className="text-sm mt-4 text-gray-500">
                  Interactive map would be integrated here
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
