import { Link } from 'react-router';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#18355f] text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Club Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#18355f] text-xl font-bold">MTG</span>
              </div>
              <div>
                <div className="font-bold text-lg">Mitunguu United FC</div>
                <div className="text-sm text-[#cc9f4b]">Pride of Meru</div>
              </div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Building champions on and off the field. Join us in our journey to football excellence.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#cc9f4b] rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#cc9f4b] rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-[#cc9f4b] rounded-full flex items-center justify-center transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/team" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/fixtures" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Fixtures & Results
                </Link>
              </li>
              <li>
                <Link to="/standings" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Standings
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/media" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Media Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Club */}
          <div>
            <h3 className="font-bold text-lg mb-4">Club</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/club" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/club/history" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Club History
                </Link>
              </li>
              <li>
                <Link to="/sponsors" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Our Sponsors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-300 hover:text-[#cc9f4b] transition-colors">
                  Official Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-[#cc9f4b]" />
                <span className="text-gray-300">
                  Mitunguu Stadium
                  <br />
                  Mitunguu, Meru County
                  <br />
                  Kenya
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-[#cc9f4b]" />
                <span className="text-gray-300">+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0 text-[#cc9f4b]" />
                <span className="text-gray-300">info@mitunguuunited.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} Mitunguu United FC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#cc9f4b] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#cc9f4b] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
